import { useState } from 'react';
import SEOMeta from '../../components/SEO/SEOMeta';

export default function Contacto() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '', honeypot: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.honeypot) {
      // Bot detected, silently reject
      setSent(true); 
      return;
    }
    
    // Fallback to mailto link since there is no backend
    const subject = encodeURIComponent('Contacto desde UniTools');
    const body = encodeURIComponent(`Nombre: ${formData.name}\nMensaje:\n${formData.message}`);
    window.location.href = `mailto:contacto@plataforma-universitariainteligente.com?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <>
      <SEOMeta 
        title="Contacto | UniTools"
        description="Contacta con el equipo de UniTools para sugerencias, errores u oportunidades de colaboración."
      />
      <main className="container fade-in" style={{ padding: '4rem 1.5rem', maxWidth: '600px' }}>
        <h1 style={{ marginBottom: '1rem' }}>Contacto</h1>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
          ¿Tienes una sugerencia para una nueva herramienta? ¿Has encontrado un error? Escríbenos.
        </p>

        {sent ? (
          <div className="card" style={{ padding: '2rem', textAlign: 'center', backgroundColor: 'var(--bg-secondary)' }}>
            <h2 style={{ color: 'var(--accent-green)' }}>¡Gracias por contactar!</h2>
            <p>Hemos abierto tu cliente de correo para enviar el mensaje.</p>
            <button className="btn-secondary mt-4" onClick={() => setSent(false)}>Enviar otro mensaje</button>
          </div>
        ) : (
          <form className="card" onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', padding: '2rem' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Nombre</label>
              <input required type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
            </div>
            
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Correo Electrónico</label>
              <input required type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
            </div>

            {/* Honeypot field (hidden from users, visible to bots) */}
            <div className="sr-only">
              <label>No rellenar esto si eres humano</label>
              <input type="text" tabIndex="-1" value={formData.honeypot} onChange={e => setFormData({...formData, honeypot: e.target.value})} />
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Mensaje</label>
              <textarea 
                required 
                rows="5" 
                style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)', fontFamily: 'inherit', resize: 'vertical' }}
                value={formData.message} 
                onChange={e => setFormData({...formData, message: e.target.value})} 
              />
            </div>

            <button type="submit" className="btn-primary" style={{ marginTop: '0.5rem' }}>Enviar Mensaje</button>
          </form>
        )}
      </main>
    </>
  );
}
