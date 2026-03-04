import { Link } from 'react-router-dom';
import { GraduationCap } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer style={{ 
      borderTop: '1px solid var(--border-color)', 
      backgroundColor: 'var(--bg-primary)',
      padding: '3rem 0',
      marginTop: 'auto'
    }}>
      <div className="container responsive-grid-small">
        {/* Brand */}
        <div>
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600, fontSize: '1.25rem', marginBottom: '1rem' }}>
            <GraduationCap size={24} color="var(--accent-blue)" />
            <span>UniTools</span>
          </Link>
          <p style={{ fontSize: '0.875rem' }}>
            Herramientas inteligentes y gratuitas para simplificar tu vida universitaria.
          </p>
        </div>

        {/* Herramientas */}
        <div>
          <h3 style={{ fontSize: '1rem', marginBottom: '1rem' }}>Herramientas</h3>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.875rem' }}>
            <li><Link to="/calculadora-matricula">Calculadora de Matrícula</Link></li>
            <li><Link to="/control-asistencia-universidad">Control de Asistencia</Link></li>
            <li><Link to="/generador-horario-universitario">Generador de Horarios</Link></li>
          </ul>
        </div>

        {/* Guías */}
        <div>
          <h3 style={{ fontSize: '1rem', marginBottom: '1rem' }}>Guías</h3>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.875rem' }}>
            <li><Link to="/precio-creditos-universidad-espana">Precio créditos España</Link></li>
            <li><Link to="/cuanto-cuesta-segunda-matricula">Coste de la 2ª matrícula</Link></li>
            <li><Link to="/minimo-asistencia-universidad">¿Cuánto es el mínimo de asistencia?</Link></li>
            <li><Link to="/como-hacer-horario-universitario">Cómo hacer tu horario</Link></li>
          </ul>
        </div>

        {/* Legal */}
        <div>
          <h3 style={{ fontSize: '1rem', marginBottom: '1rem' }}>Legal y Más</h3>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.875rem' }}>
            <li><Link to="/sobre-la-plataforma">Sobre la plataforma</Link></li>
            <li><Link to="/contacto">Contacto</Link></li>
            <li><Link to="/privacidad">Política de Privacidad</Link></li>
            <li><Link to="/cookies">Política de Cookies</Link></li>
            <li><Link to="/aviso-legal">Aviso Legal</Link></li>
            <li><Link to="/mapa-del-sitio">Mapa del sitio</Link></li>
          </ul>
        </div>
      </div>

      <div className="container" style={{ 
        marginTop: '3rem', 
        paddingTop: '1.5rem', 
        borderTop: '1px solid var(--border-color)',
        textAlign: 'center',
        fontSize: '0.875rem',
        color: 'var(--text-secondary)'
      }}>
        &copy; {currentYear} UniTools. Todos los derechos reservados. Mantenido con ♥ para estudiantes.
      </div>
    </footer>
  );
}
