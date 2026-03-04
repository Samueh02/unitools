import { useState, useEffect } from 'react';

export default function CookieConsent() {
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('consent_cookies');
    if (!consent) {
      setShowBanner(true);
    }
  }, []);

  const handleConsent = (accepted) => {
    localStorage.setItem('consent_cookies', accepted ? 'true' : 'false');
    setShowBanner(false);
    
    // If accepted, we could trigger a custom event that analytics hooks listen to
    if (accepted) {
      window.dispatchEvent(new Event('cookies_accepted'));
    }
  };

  if (!showBanner) return null;

  return (
    <div style={{
      position: 'fixed',
      bottom: 0,
      left: 0,
      right: 0,
      backgroundColor: 'var(--bg-primary)',
      borderTop: '1px solid var(--border-color)',
      padding: '1.5rem',
      boxShadow: '0 -4px 6px -1px rgba(0, 0, 0, 0.1)',
      zIndex: 9999,
      display: 'flex',
      flexDirection: 'column',
      gap: '1rem',
      alignItems: 'center',
      justifyContent: 'space-between'
    }} className="container">
      <div style={{ maxWidth: '800px' }}>
        <h3 style={{ fontSize: '1.125rem', marginBottom: '0.5rem' }}>Valoramos tu privacidad</h3>
        <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
          Utilizamos cookies propias y de terceros para mostrarte publicidad y analizar nuestro tráfico. 
          Al hacer clic en "Aceptar", aceptas su uso. Puedes leer más en nuestra <a href="/cookies" style={{ textDecoration: 'underline' }}>Política de Cookies</a>.
        </p>
      </div>
      <div style={{ display: 'flex', gap: '1rem' }}>
        <button 
          onClick={() => handleConsent(false)}
          className="btn-secondary"
        >
          Rechazar
        </button>
        <button 
          onClick={() => handleConsent(true)}
          className="btn-primary"
        >
          Aceptar
        </button>
      </div>
    </div>
  );
}
