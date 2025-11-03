
import { useEffect, useState } from 'react';

const PerformanceOptimizer = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Preload critical resources
    const preloadCriticalResources = () => {
      const criticalImages = [
        'https://readdy.ai/api/search-image?query=modern%20government%20office%20communication%20technology%20digital%20transformation%20municipal%20building%20professional%20lighting%20cityscape%20background&width=1920&height=1080&seq=hero_bg&orientation=landscape'
      ];

      criticalImages.forEach(src => {
        const link = document.createElement('link');
        link.rel = 'preload';
        link.as = 'image';
        link.href = src;
        document.head.appendChild(link);
      });
    };

    // Optimize images with intersection observer
    const optimizeImages = () => {
      const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const img = entry.target as HTMLImageElement;
            if (img.dataset.src) {
              img.src = img.dataset.src;
              img.classList.remove('lazy');
              observer.unobserve(img);
            }
          }
        });
      });

      // Observe all lazy images
      const lazyImages = document.querySelectorAll('img[data-src]');
      lazyImages.forEach(img => imageObserver.observe(img));
    };

    // Defer non-critical scripts
    const deferNonCriticalScripts = () => {
      const scripts = [
        'https://connect.facebook.net/en_US/fbevents.js',
        'https://www.googletagmanager.com/gtm.js'
      ];

      scripts.forEach(src => {
        const script = document.createElement('script');
        script.src = src;
        script.async = true;
        script.defer = true;
        document.head.appendChild(script);
      });
    };

    // Optimize font loading
    const optimizeFonts = () => {
      // Preload critical fonts
      const fontPreload = document.createElement('link');
      fontPreload.rel = 'preload';
      fontPreload.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap';
      fontPreload.as = 'style';
      fontPreload.onload = function() {
        (this as any).onload = null;
        (this as any).rel = 'stylesheet';
      };
      document.head.appendChild(fontPreload);
    };

    // Minimize main thread blocking
    const optimizeMainThread = () => {
      // Use requestIdleCallback for non-critical operations
      if ('requestIdleCallback' in window) {
        requestIdleCallback(() => {
          // Non-critical operations here
          optimizeImages();
        });
      } else {
        setTimeout(() => {
          optimizeImages();
        }, 1000);
      }
    };

    // Resource hints
    const addResourceHints = () => {
      const domains = [
        'https://readdy.ai',
        'https://connect.facebook.net',
        'https://www.googletagmanager.com',
        'https://api.ipify.org'
      ];

      domains.forEach(domain => {
        const link = document.createElement('link');
        link.rel = 'dns-prefetch';
        link.href = domain;
        document.head.appendChild(link);
      });
    };

    // Critical CSS inlining
    const inlineCriticalCSS = () => {
      const criticalCSS = `
        .hero-section { min-height: 100vh; }
        .hero-gradient { background: linear-gradient(135deg, #1e3a8a 0%, #1e40af 50%, #3730a3 100%); }
        .text-loading { animation: pulse 2s infinite; }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
      `;

      const style = document.createElement('style');
      style.textContent = criticalCSS;
      document.head.appendChild(style);
    };

    // Service Worker registration
    const registerServiceWorker = () => {
      if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('/sw.js').catch(err => {
          console.log('SW registration failed');
        });
      }
    };

    // Web Vitals monitoring
    const monitorWebVitals = () => {
      // Core Web Vitals tracking
      const trackWebVital = (metric: any) => {
        if (typeof window !== 'undefined' && (window as any).gtag) {
          (window as any).gtag('event', metric.name, {
            event_category: 'Web Vitals',
            event_label: metric.id,
            value: Math.round(metric.name === 'CLS' ? metric.value * 1000 : metric.value),
            non_interaction: true
          });
        }
      };

      // LCP (Largest Contentful Paint)
      if ('PerformanceObserver' in window) {
        const lcpObserver = new PerformanceObserver((list) => {
          const entries = list.getEntries();
          const lastEntry = entries[entries.length - 1];
          trackWebVital({
            name: 'LCP',
            value: lastEntry.startTime,
            id: 'lcp-' + Date.now()
          });
        });
        lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] });

        // FID (First Input Delay)
        const fidObserver = new PerformanceObserver((list) => {
          const entries = list.getEntries();
          entries.forEach(entry => {
            trackWebVital({
              name: 'FID',
              value: entry.processingStart - entry.startTime,
              id: 'fid-' + Date.now()
            });
          });
        });
        fidObserver.observe({ entryTypes: ['first-input'] });

        // CLS (Cumulative Layout Shift)
        let clsValue = 0;
        const clsObserver = new PerformanceObserver((list) => {
          const entries = list.getEntries();
          entries.forEach(entry => {
            if (!(entry as any).hadRecentInput) {
              clsValue += (entry as any).value;
            }
          });
          trackWebVital({
            name: 'CLS',
            value: clsValue,
            id: 'cls-' + Date.now()
          });
        });
        clsObserver.observe({ entryTypes: ['layout-shift'] });
      }
    };

    // Initialize all optimizations
    preloadCriticalResources();
    addResourceHints();
    inlineCriticalCSS();
    optimizeFonts();
    optimizeMainThread();
    registerServiceWorker();
    monitorWebVitals();

    // Defer non-critical operations
    setTimeout(() => {
      deferNonCriticalScripts();
    }, 1000);

    setIsLoaded(true);
  }, []);

  return null;
};

export default PerformanceOptimizer;
