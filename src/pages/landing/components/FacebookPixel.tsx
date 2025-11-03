
import { useEffect } from 'react';

interface FacebookPixelProps {
  pixelId: string;
  accessToken?: string;
}

const FacebookPixel: React.FC<FacebookPixelProps> = ({ pixelId, accessToken }) => {
  useEffect(() => {
    // Facebook Pixel Base Code
    const initFacebookPixel = () => {
      (function(f: any, b: any, e: any, v: any, n?: any, t?: any, s?: any) {
        if (f.fbq) return;
        n = f.fbq = function() {
          n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
        };
        if (!f._fbq) f._fbq = n;
        n.push = n;
        n.loaded = !0;
        n.version = '2.0';
        n.queue = [];
        t = b.createElement(e);
        t.async = !0;
        t.src = v;
        s = b.getElementsByTagName(e)[0];
        s.parentNode.insertBefore(t, s);
      })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');

      // Initialize pixel
      (window as any).fbq('init', pixelId);
      
      // Track page view
      (window as any).fbq('track', 'PageView');

      // Enable advanced matching and automatic configuration
      (window as any).fbq('set', 'autoConfig', false, pixelId);
    };

    // Conversions API Integration
    const initConversionsAPI = () => {
      if (!accessToken) return;

      const sendServerEvent = async (eventName: string, eventData: any) => {
        try {
          const payload = {
            data: [{
              event_name: eventName,
              event_time: Math.floor(Date.now() / 1000),
              action_source: 'website',
              event_source_url: window.location.href,
              user_data: {
                client_ip_address: await getClientIP(),
                client_user_agent: navigator.userAgent,
                fbc: getCookie('_fbc'),
                fbp: getCookie('_fbp'),
                em: eventData.email ? await hashEmail(eventData.email) : undefined,
                ph: eventData.phone ? await hashPhone(eventData.phone) : undefined
              },
              custom_data: eventData.customData || {},
              event_id: generateEventId()
            }],
            access_token: accessToken,
            test_event_code: process.env.NODE_ENV === 'development' ? 'TEST12345' : undefined
          };

          await fetch(`https://graph.facebook.com/v18.0/${pixelId}/events`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify(payload)
          });
        } catch (error) {
          console.error('Conversions API Error:', error);
        }
      };

      // Attach server event tracking to pixel events
      const originalFbq = (window as any).fbq;
      (window as any).fbq = function() {
        const eventName = arguments[1];
        const eventData = arguments[2] || {};
        
        // Call original pixel
        originalFbq.apply(this, arguments);
        
        // Send to Conversions API
        if (['Lead', 'Purchase', 'AddToCart', 'ViewContent'].includes(eventName)) {
          sendServerEvent(eventName, eventData);
        }
      };
    };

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

    const hashEmail = async (email: string): Promise<string> => {
      const encoder = new TextEncoder();
      const data = encoder.encode(email.toLowerCase().trim());
      const hashBuffer = await crypto.subtle.digest('SHA-256', data);
      const hashArray = Array.from(new Uint8Array(hashBuffer));
      return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    };

    const hashPhone = async (phone: string): Promise<string> => {
      const cleanPhone = phone.replace(/\D/g, '');
      const encoder = new TextEncoder();
      const data = encoder.encode(cleanPhone);
      const hashBuffer = await crypto.subtle.digest('SHA-256', data);
      const hashArray = Array.from(new Uint8Array(hashBuffer));
      return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    };

    const generateEventId = (): string => {
      return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
    };

    // Initialize tracking
    initFacebookPixel();
    initConversionsAPI();

    // Enhanced event tracking
    const trackEnhancedEvents = () => {
      // Scroll depth tracking
      let maxScroll = 0;
      const trackScroll = () => {
        const scrollPercent = Math.round((window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100);
        if (scrollPercent > maxScroll && scrollPercent % 25 === 0) {
          maxScroll = scrollPercent;
          (window as any).fbq('trackCustom', 'ScrollDepth', { scroll_percent: scrollPercent });
        }
      };

      // Time on page tracking
      let timeOnPage = 0;
      const trackTimeOnPage = () => {
        timeOnPage += 30;
        if (timeOnPage % 60 === 0) {
          (window as any).fbq('trackCustom', 'TimeOnPage', { seconds: timeOnPage });
        }
      };

      // Form interaction tracking
      const trackFormInteractions = () => {
        const forms = document.querySelectorAll('form');
        forms.forEach(form => {
          const inputs = form.querySelectorAll('input, textarea, select');
          inputs.forEach((input, index) => {
            input.addEventListener('focus', () => {
              (window as any).fbq('trackCustom', 'FormStart', { form_position: index });
            }, { once: true });
          });
        });
      };

      // Button click tracking
      const trackButtonClicks = () => {
        const buttons = document.querySelectorAll('button[data-track], a[data-track]');
        buttons.forEach(button => {
          button.addEventListener('click', () => {
            const trackingData = button.getAttribute('data-track');
            if (trackingData) {
              (window as any).fbq('trackCustom', 'ButtonClick', { button_type: trackingData });
            }
          });
        });
      };

      // Initialize enhanced tracking
      document.addEventListener('scroll', trackScroll);
      setInterval(trackTimeOnPage, 30000);
      trackFormInteractions();
      trackButtonClicks();
    };

    // Wait for DOM to be ready
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', trackEnhancedEvents);
    } else {
      trackEnhancedEvents();
    }

    // Cleanup
    return () => {
      document.removeEventListener('scroll', () => {});
    };
  }, [pixelId, accessToken]);

  return null;
};

export default FacebookPixel;
