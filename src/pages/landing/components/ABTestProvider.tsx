
import React, { createContext, useContext, useEffect, useState } from 'react';

interface ABTestVariant {
  id: string;
  name: string;
  weight: number;
  data: any;
}

interface ABTest {
  testId: string;
  variants: ABTestVariant[];
  active: boolean;
}

interface ABTestContextType {
  getVariant: (testId: string) => ABTestVariant | null;
  trackConversion: (testId: string, conversionType: string, value?: number) => void;
  isVariant: (testId: string, variantId: string) => boolean;
}

const ABTestContext = createContext<ABTestContextType | undefined>(undefined);

export const useABTest = () => {
  const context = useContext(ABTestContext);
  if (!context) {
    throw new Error('useABTest must be used within an ABTestProvider');
  }
  return context;
};

interface ABTestProviderProps {
  children: React.ReactNode;
  tests: ABTest[];
  userId?: string;
}

export const ABTestProvider: React.FC<ABTestProviderProps> = ({
  children,
  tests,
  userId,
}) => {
  const [assignedVariants, setAssignedVariants] = useState<
    Record<string, ABTestVariant>
  >({});

  // Stable hash function for consistent variant assignment
  const hashString = (str: string): number => {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i);
      hash = (hash << 5) - hash + char;
      hash = hash & hash; // Convert to 32‑bit integer
    }
    return Math.abs(hash);
  };

  // Get or create a session identifier (fallback safe for non‑browser environments)
  const getSessionId = (): string => {
    if (typeof window === 'undefined') {
      return '';
    }
    try {
      let sessionId = localStorage.getItem('ab_session_id');
      if (!sessionId) {
        sessionId = Math.random().toString(36).substring(2, 15);
        localStorage.setItem('ab_session_id', sessionId);
      }
      return sessionId;
    } catch (e) {
      // In case localStorage is disabled or unavailable
      return '';
    }
  };

  // Assign variant based on user ID or session
  const assignVariant = (test: ABTest): ABTestVariant => {
    const identifier = userId || getSessionId();
    const hash = hashString(`${test.testId}-${identifier}`);
    const normalized = (hash % 100) / 100; // 0‑1 range

    let cumulativeWeight = 0;
    for (const variant of test.variants) {
      cumulativeWeight += variant.weight;
      if (normalized <= cumulativeWeight) {
        return variant;
      }
    }

    // Fallback to first variant (should never happen if weights sum to 1)
    return test.variants[0];
  };

  // Initialise variant assignments (client‑side only)
  useEffect(() => {
    if (typeof window === 'undefined') {
      // Prevent execution during SSR
      return;
    }

    const variants: Record<string, ABTestVariant> = {};

    tests.forEach((test) => {
      if (!test.active) return;

      // Try to re‑use a stored variant
      const storedKey = `ab_variant_${test.testId}`;
      try {
        const storedVariant = localStorage.getItem(storedKey);
        if (storedVariant) {
          const parsed = JSON.parse(storedVariant);
          const match = test.variants.find((v) => v.id === parsed.id);
          if (match) {
            variants[test.testId] = match;
            return;
          }
        }
      } catch {
        // Corrupted data – ignore and assign a new variant
      }

      // Assign a fresh variant
      const variant = assignVariant(test);
      variants[test.testId] = variant;

      // Persist the assignment
      try {
        localStorage.setItem(storedKey, JSON.stringify(variant));
      } catch {
        // Silently ignore storage errors
      }

      // Track assignment (Google Analytics, if present)
      if ((window as any).gtag) {
        (window as any).gtag('event', 'ab_test_assignment', {
          test_id: test.testId,
          variant_id: variant.id,
          variant_name: variant.name,
        });
      }
    });

    setAssignedVariants(variants);
  }, [tests, userId]);

  const getVariant = (testId: string): ABTestVariant | null => {
    return assignedVariants[testId] || null;
  };

  const trackConversion = (
    testId: string,
    conversionType: string,
    value?: number
  ) => {
    const variant = assignedVariants[testId];
    if (!variant) return;

    const conversionValue = value ?? 0;

    // Google Analytics
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'ab_test_conversion', {
        test_id: testId,
        variant_id: variant.id,
        variant_name: variant.name,
        conversion_type: conversionType,
        value: conversionValue,
        currency: 'BRL',
      });
    }

    // Facebook Pixel
    if (typeof window !== 'undefined' && (window as any).fbq) {
      (window as any).fbq('trackCustom', 'ABTestConversion', {
        test_id: testId,
        variant_id: variant.id,
        conversion_type: conversionType,
        value: conversionValue,
      });
    }

    // Store conversion locally for later analysis
    try {
      const stored = localStorage.getItem('ab_conversions') || '[]';
      const conversions = JSON.parse(stored);
      conversions.push({
        testId,
        variantId: variant.id,
        conversionType,
        value: conversionValue,
        timestamp: Date.now(),
      });
      localStorage.setItem('ab_conversions', JSON.stringify(conversions));
    } catch {
      // Silently ignore storage errors
    }
  };

  const isVariant = (testId: string, variantId: string): boolean => {
    const variant = assignedVariants[testId];
    return variant?.id === variantId;
  };

  const contextValue: ABTestContextType = {
    getVariant,
    trackConversion,
    isVariant,
  };

  return (
    <ABTestContext.Provider value={contextValue}>
      {children}
    </ABTestContext.Provider>
  );
};

// Hook for easy variant data access
export const useVariant = (testId: string) => {
  const { getVariant } = useABTest();
  return getVariant(testId);
};

// Hook for conversion tracking
export const useConversion = () => {
  const { trackConversion } = useABTest();
  return trackConversion;
};

export default ABTestProvider;
