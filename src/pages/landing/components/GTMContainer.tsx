
import { useEffect } from 'react';

interface GTMContainerProps {
  gtmId: string;
}

const GTMContainer: React.FC<GTMContainerProps> = ({ gtmId }) => {
  useEffect(() => {
    // Google Tag Manager
    const initGTM = () => {
      // GTM Script
      (function(w: any, d: any, s: any, l: any, i: any) {
        w[l] = w[l] || [];
        w[l].push({'gtm.start': new Date().getTime(), event: 'gtm.js'});
        const f = d.getElementsByTagName(s)[0];
        const j = d.createElement(s);
        const dl = l !== 'dataLayer' ? '&l=' + l : '';
        j.async = true;
        j.src = 'https://www.googletagmanager.com/gtm.js?id=' + i + dl;
        f.parentNode.insertBefore(j, f);
      })(window, document, 'script', 'dataLayer', gtmId);

      // Initialize dataLayer
      (window as any).dataLayer = (window as any).dataLayer || [];
      
      // GTM helper functions
      (window as any).gtag = function() {
        (window as any).dataLayer.push(arguments);
      };

      // Send initial page view
      (window as any).gtag('config', gtmId, {
        page_title: document.title,
        page_location: window.location.href
      });
    };

    // Enhanced ecommerce tracking
    const trackEnhancedEcommerce = () => {
      // Track demo request as purchase
      (window as any).trackDemoRequest = (formData: any) => {
        (window as any).gtag('event', 'purchase', {
          transaction_id: 'demo_' + Date.now(),
          value: 500,
          currency: 'BRL',
          items: [{
            item_id: 'demo_request',
            item_name: 'SEMCOM Demo Request',
            category: 'Software Demo',
            quantity: 1,
            price: 500
          }],
          user_data: {
            email: formData.email,
            phone: formData.telefone
          }
        });
      };

      // Track form interactions
      (window as any).trackFormStep = (step: string) => {
        (window as any).gtag('event', 'begin_checkout', {
          currency: 'BRL',
          value: 500,
          checkout_step: step,
          items: [{
            item_id: 'demo_request',
            item_name: 'SEMCOM Demo Request',
            category: 'Software Demo',
            quantity: 1,
            price: 500
          }]
        });
      };

      // Track page engagement
      (window as any).trackEngagement = (action: string, value?: number) => {
        (window as any).gtag('event', 'engagement', {
          engagement_time_msec: value || 1000,
          action: action
        });
      };
    };

    // User behavior tracking
    const trackUserBehavior = () => {
      // Scroll tracking
      let scrollTracked = false;
      const trackScroll = () => {
        if (!scrollTracked && window.scrollY > 100) {
          scrollTracked = true;
          (window as any).gtag('event', 'scroll', {
            event_category: 'engagement',
            event_label: 'page_scroll_depth_100px'
          });
        }
      };

      // Time on page
      setTimeout(() => {
        (window as any).gtag('event', 'timing_complete', {
          name: 'page_view_duration',
          value: 30000 // 30 seconds
        });
      }, 30000);

      // Exit intent
      let exitIntentTracked = false;
      const trackExitIntent = (e: MouseEvent) => {
        if (!exitIntentTracked && e.clientY <= 0) {
          exitIntentTracked = true;
          (window as any).gtag('event', 'exit_intent', {
            event_category: 'engagement',
            event_label: 'mouse_leave_top'
          });
        }
      };

      // Event listeners
      document.addEventListener('scroll', trackScroll);
      document.addEventListener('mouseleave', trackExitIntent);

      return () => {
        document.removeEventListener('scroll', trackScroll);
        document.removeEventListener('mouseleave', trackExitIntent);
      };
    };

    // Initialize GTM
    initGTM();
    trackEnhancedEcommerce();
    const cleanup = trackUserBehavior();

    return cleanup;
  }, [gtmId]);

  return (
    <>
      {/* GTM noscript fallback */}
      <noscript>
        <iframe 
          src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
          height="0" 
          width="0" 
          style={{ display: 'none', visibility: 'hidden' }}
        />
      </noscript>
    </>
  );
};

export default GTMContainer;
