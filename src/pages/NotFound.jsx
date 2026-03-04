import { Link } from 'react-router-dom';
import SEOMeta from '../components/SEO/SEOMeta';

export default function NotFound() {
  return (
    <>
      <SEOMeta 
        title="404 - Página No Encontrada | UniTools"
        description="Esa página no existe, pero tenemos herramientas universitarias muy útiles."
        noindex={true}
      />
      
      <main className="container" style={{ padding: '4rem 1.5rem', textAlign: 'center', minHeight: '60vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
        <h1 style={{ fontSize: '4rem', color: 'var(--accent-red)', marginBottom: '0.5rem' }}>404</h1>
        <h2 style={{ marginBottom: '2rem' }}>Oops! Esta página se quedó dormida en clase...</h2>
        <p style={{ maxWidth: '500px', marginBottom: '3rem' }}>
          La ruta que buscas no existe o ha sido movida. Pero no te preocupes, puedes usar cualquiera de nuestras herramientas:
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'center' }}>
          <Link to="/calculadora-matricula" className="btn-secondary">Calculadora</Link>
          <Link to="/control-asistencia-universidad" className="btn-secondary">Asistencia</Link>
          <Link to="/generador-horario-universitario" className="btn-secondary">Generador de Horario</Link>
        </div>

        <div style={{ marginTop: '2rem' }}>
          <Link to="/" className="btn-primary">Volver al Inicio</Link>
        </div>
      </main>
    </>
  );
}
