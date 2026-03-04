import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const GA_MEASUREMENT_ID = 'G-XXXXXXXXXX'; // TODO: replace with real ID

export function useAnalytics() {
  const location = useLocation();

  useEffect(() => {
    const handleConsent = () => {
      // Don't track if consent isn't granted
      if (localStorage.getItem('consent_cookies') !== 'true') return;

      // Track pageview
      if (window.gtag) {
        window.gtag('config', GA_MEASUREMENT_ID, {
          page_path: location.pathname,
        });
      }
    };
    
    // Attempt tracking on route change
    handleConsent();

    // Also listen for first-time acceptance
    window.addEventListener('cookies_accepted', handleConsent);
    return () => window.removeEventListener('cookies_accepted', handleConsent);
  }, [location.pathname]);

  // Scroll depth tracking
  useEffect(() => {
    if (localStorage.getItem('consent_cookies') !== 'true') return;

    const milestones = [25, 50, 75, 100];
    const scrolled = new Set();
    
    // Only track scroll on long articles, skip if height is small
    const handleScroll = () => {
      if (document.body.scrollHeight <= window.innerHeight * 1.5) return;

      const scrollPercent = Math.round(
        ((window.scrollY + window.innerHeight) / document.body.scrollHeight) * 100
      );

      milestones.forEach(m => {
        if (scrollPercent >= m && !scrolled.has(m)) {
          scrolled.add(m);
          trackEvent('scroll_depth', { percent: m, page: location.pathname });
        }
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]);

  const trackEvent = (eventName, params = {}) => {
    if (localStorage.getItem('consent_cookies') !== 'true') return;
    if (window.gtag) {
      window.gtag('event', eventName, params);
    }
  };

  return { trackEvent };
}
