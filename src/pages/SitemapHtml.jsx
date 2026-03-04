import SEOMeta from '../components/SEO/SEOMeta';
import { Link } from 'react-router-dom';

export default function SitemapHtml() {
  return (
    <>
      {/* HTML Sitemap is normally indexed, but we were told noindex=true could be applied. We'll leave it indexed to help bots find deep links, or follow instructions to noindex. Let's NOINDEX to avoid thin content padding. */}
      <SEOMeta 
        title="Mapa del Sitio | UniTools"
        description="Acceso rápido a todas las herramientas y guías de UniTools."
        noindex={true}
      />
      <main className="container fade-in" style={{ padding: '4rem 1.5rem', maxWidth: '800px', minHeight: '70vh' }}>
        <h1 style={{ marginBottom: '2rem' }}>Mapa del Sitio</h1>
        
        <div className="responsive-grid">
          <section>
            <h2>Herramientas Principales</h2>
            <ul style={{ lineHeight: '2' }}>
              <li><Link to="/" style={{ color: 'var(--accent-blue)' }}>Inicio</Link></li>
              <li><Link to="/calculadora-matricula" style={{ color: 'var(--accent-blue)' }}>Calculadora de Coste de Matrícula</Link></li>
              <li><Link to="/control-asistencia-universidad" style={{ color: 'var(--accent-blue)' }}>Control de Asistencia</Link></li>
              <li><Link to="/generador-horario-universitario" style={{ color: 'var(--accent-blue)' }}>Generador de Horarios</Link></li>
            </ul>
          </section>

          <section>
            <h2>Guías para Estudiantes</h2>
            <ul style={{ lineHeight: '2' }}>
              <li><Link to="/precio-creditos-universidad-espana" style={{ color: 'var(--accent-blue)' }}>Precio créditos universitarios en España</Link></li>
              <li><Link to="/cuanto-cuesta-segunda-matricula" style={{ color: 'var(--accent-blue)' }}>¿Cuánto cuesta la 2ª matrícula?</Link></li>
              <li><Link to="/minimo-asistencia-universidad" style={{ color: 'var(--accent-blue)' }}>Mínimo de asistencia a clase</Link></li>
              <li><Link to="/como-hacer-horario-universitario" style={{ color: 'var(--accent-blue)' }}>Cómo hacer un horario universitario</Link></li>
            </ul>
          </section>

          <section>
            <h2>Páginas Legales y Soporte</h2>
            <ul style={{ lineHeight: '2' }}>
              <li><Link to="/sobre-la-plataforma" style={{ color: 'var(--text-secondary)' }}>Sobre la plataforma</Link></li>
              <li><Link to="/contacto" style={{ color: 'var(--text-secondary)' }}>Contacto</Link></li>
              <li><Link to="/privacidad" style={{ color: 'var(--text-secondary)' }}>Política de Privacidad</Link></li>
              <li><Link to="/cookies" style={{ color: 'var(--text-secondary)' }}>Política de Cookies</Link></li>
              <li><Link to="/aviso-legal" style={{ color: 'var(--text-secondary)' }}>Aviso Legal</Link></li>
            </ul>
          </section>
        </div>
      </main>
    </>
  );
}
