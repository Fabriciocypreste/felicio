
import { useEffect, useCallback } from 'react';

interface TrackingConfig {
  pixelId?: string;
  gtmId?: string;
  accessToken?: string;
}

interface EventData {
  eventName: string;
  parameters?: Record<string, any>;
  userData?: {
    email?: string;
    phone?: string;
    firstName?: string;
    lastName?: string;
  };
}

export const useTracking = (config: TrackingConfig) => {
  // Track Facebook Pixel events
  const trackPixelEvent = useCallback((eventData: EventData) => {
    if (typeof window !== 'undefined' && (window as any).fbq && config.pixelId) {
      const { eventName, parameters = {} } = eventData;

      // Generate event ID for deduplication
      const eventId = Math.random().toString(36).substring(2, 15);

      // Track with pixel
      (window as any).fbq('track', eventName, {
        ...parameters,
        event_id: eventId,
      });

      // Also send to Conversions API if access token is available
      if (config.accessToken) {
        sendToConversionsAPI(eventData, eventId);
      }
    }
  }, [config.pixelId, config.accessToken]);

  // Track Google Analytics/GTM events
  const trackGTMEvent = useCallback((eventData: EventData) => {
    if (typeof window !== 'undefined' && (window as any).gtag && config.gtmId) {
      const { eventName, parameters = {} } = eventData;

      (window as any).gtag('event', eventName, {
        ...parameters,
        event_category: 'Landing Page',
        send_to: config.gtmId,
      });
    }
  }, [config.gtmId]);

  // Send events to Facebook Conversions API
  const sendToConversionsAPI = async (eventData: EventData, eventId: string) => {
    if (!config.pixelId || !config.accessToken) return;

    try {
      const payload = {
        data: [
          {
            event_name: eventData.eventName,
            event_time: Math.floor(Date.now() / 1000),
            event_id: eventId,
            action_source: 'website',
            event_source_url: window.location.href,
            user_data: {
              client_ip_address: await getClientIP(),
              client_user_agent: navigator.userAgent,
              fbc: getCookie('_fbc'),
              fbp: getCookie('_fbp'),
              em: eventData.userData?.email
                ? await hashData(eventData.userData.email)
                : undefined,
              ph: eventData.userData?.phone
                ? await hashData(eventData.userData.phone.replace(/\D/g, ''))
                : undefined,
              fn: eventData.userData?.firstName
                ? await hashData(eventData.userData.firstName)
                : undefined,
              ln: eventData.userData?.lastName
                ? await hashData(eventData.userData.lastName)
                : undefined,
            },
            custom_data: eventData.parameters || {},
          },
        ],
        access_token: config.accessToken,
      };

      await fetch(`https://graph.facebook.com/v18.0/${config.pixelId}/events`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });
    } catch (error) {
      console.error('Conversions API Error:', error);
    }
  };

  // Combined tracking function
  const track = useCallback(
    (eventData: EventData) => {
      trackPixelEvent(eventData);
      trackGTMEvent(eventData);
    },
    [trackPixelEvent, trackGTMEvent]
  );

  // Specific tracking methods
  const trackPageView = useCallback(() => {
    track({
      eventName: 'PageView',
      parameters: {
        page_title: document.title,
        page_location: window.location.href,
      },
    });
  }, [track]);

  const trackViewContent = useCallback(() => {
    track({
      eventName: 'ViewContent',
      parameters: {
        content_type: 'product',
        content_ids: ['semcom-landing'],
        content_name: 'SEMCOM Landing Page',
        value: 0,
        currency: 'BRL',
      },
    });
  }, [track]);

  const trackLead = useCallback(
    (userData: any) => {
      track({
        eventName: 'Lead',
        parameters: {
          content_name: 'SEMCOM Demo Request',
          content_category: 'Software Demo',
          value: 500,
          currency: 'BRL',
          predicted_ltv: 5000,
        },
        userData: {
          email: userData.email,
          phone: userData.telefone,
          firstName: userData.nome?.split(' ')[0],
          lastName: userData.nome?.split(' ').slice(1).join(' '),
        },
      });
    },
    [track]
  );

  const trackPurchase = useCallback(
    (userData: any, value: number) => {
      track({
        eventName: 'Purchase',
        parameters: {
          transaction_id: 'demo_' + Date.now(),
          value,
          currency: 'BRL',
          content_ids: ['semcom-demo'],
          content_type: 'product',
          num_items: 1,
        },
        userData,
      });
    },
    [track]
  );

  const trackCustomEvent = useCallback(
    (eventName: string, parameters?: Record<string, any>) => {
      track({
        eventName,
        parameters,
      });
    },
    [track]
  );

  // Helper functions
  const getCookie = (name: string): string | null => {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop()?.split(';').shift() || null;
    return null;
  };

  const getClientIP = async (): Promise<string> => {
    try {
      const response = await fetch('https://api.ipify.org?format=json');
      const data = await response.json();
      return data.ip;
    } catch {
      return '';
    }
  };

  const hashData = async (data: string): Promise<string> => {
    const encoder = new TextEncoder();
    const dataBuffer = encoder.encode(data.toLowerCase().trim());
    const hashBuffer = await crypto.subtle.digest('SHA-256', dataBuffer);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
  };

  // Initialize tracking on mount
  useEffect(() => {
    trackPageView();
    trackViewContent();
  }, [trackPageView, trackViewContent]);

  return {
    track,
    trackPageView,
    trackViewContent,
    trackLead,
    trackPurchase,
    trackCustomEvent,
  };
};

export default useTracking;
