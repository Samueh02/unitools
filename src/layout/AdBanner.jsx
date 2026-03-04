import { useEffect, useState } from 'react';

// Reusable AdBanner component that only renders if consent is given.
export default function AdBanner({ variant = 'middle' }) {
  const [hasConsent, setHasConsent] = useState(false);

  useEffect(() => {
    // Check initial consent
    const checkConsent = () => {
      const consent = localStorage.getItem('consent_cookies') === 'true';
      setHasConsent(consent);
      
      // If we have consent and AdSense is loaded, push the ad
      if (consent && window.adsbygoogle) {
        try {
          window.adsbygoogle.push({});
        } catch (e) {
          console.error("AdSense error", e);
        }
      }
    };

    checkConsent();

    // Listen to the custom event when user clicks "Aceptar"
    window.addEventListener('cookies_accepted', checkConsent);
    return () => window.removeEventListener('cookies_accepted', checkConsent);
  }, []);

  if (!hasConsent) return null;

  // Render logic based on variant
  const styles = {
    top: { width: '100%', height: '90px', display: 'flex', justifyContent: 'center', margin: '1rem 0' },
    middle: { width: '100%', minHeight: '250px', display: 'flex', justifyContent: 'center', margin: '2rem 0' },
    sticky: { position: 'fixed', bottom: 0, left: 0, width: '100%', height: '50px', zIndex: 40, backgroundColor: 'var(--bg-secondary)', display: 'flex', justifyContent: 'center', borderTop: '1px solid var(--border-color)' }
  };

  const adSlotInfo = {
    top: "1234567890",
    middle: "0987654321",
    sticky: "1122334455"
  };

  return (
    <div style={styles[variant]} className="ad-container-placeholder">
      {/* Real Adsense Code goes here */}
      <ins 
        className="adsbygoogle"
        style={{ display: 'block', width: '100%', height: '100%' }}
        data-ad-client="ca-pub-4395572473069039"
        data-ad-slot={adSlotInfo[variant]}
        data-ad-format={variant === 'sticky' ? 'horizontal' : 'auto'}
        data-full-width-responsive="true"
      ></ins>
    </div>
  );
}
