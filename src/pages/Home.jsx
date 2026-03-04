import { Link } from 'react-router-dom';
import SEOMeta from '../components/SEO/SEOMeta';

export default function Home() {
  return (
    <>
      <SEOMeta 
        title="Plataforma Universitaria Inteligente | Herramientas Gratuitas"
        description="Calculadora de matrícula, control de asistencia y generador de horarios para estudiantes universitarios. Todo rápido, fácil y sin registro."
      />
      
      <main className="container" style={{ padding: '4rem 1.5rem', textAlign: 'center' }}>
        <h1 className="fade-in">Simplifica tu vida universitaria</h1>
        <p className="fade-in" style={{ fontSize: '1.25rem', maxWidth: '600px', margin: '0 auto 3rem auto' }}>
          Herramientas inteligentes diseñadas para estudiantes. Calcula rápida y visualmente lo que necesitas, sin perder tiempo.
        </p>

        <div className="responsive-grid" style={{ marginTop: '2rem' }}>
          {/* Calculadora */}
          <Link to="/calculadora-matricula" className="card fade-in" style={{ textDecoration: 'none', color: 'inherit', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
            <div style={{ backgroundColor: 'var(--bg-secondary)', padding: '1rem', borderRadius: '50%', marginBottom: '1rem' }}>
              💰
            </div>
            <h2>Calculadora de Matrícula</h2>
            <p>Calcula el coste total de tu semestre créditos y recargos por 2ª o 3ª matrícula al instante.</p>
          </Link>

          {/* Asistencia */}
          <Link to="/control-asistencia-universidad" className="card fade-in" style={{ textDecoration: 'none', color: 'inherit', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', animationDelay: '0.1s' }}>
            <div style={{ backgroundColor: 'var(--bg-secondary)', padding: '1rem', borderRadius: '50%', marginBottom: '1rem' }}>
              📊
            </div>
            <h2>Control de Asistencia</h2>
            <p>Monitorea visualmente tus faltas para no suspender por debajo del mínimo legal.</p>
          </Link>

          {/* Horario */}
          <Link to="/generador-horario-universitario" className="card fade-in" style={{ textDecoration: 'none', color: 'inherit', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', animationDelay: '0.2s' }}>
            <div style={{ backgroundColor: 'var(--bg-secondary)', padding: '1rem', borderRadius: '50%', marginBottom: '1rem' }}>
              📅
            </div>
            <h2>Generador de Horarios</h2>
            <p>Crea, visualiza y exporta a PDF tu horario semanal con un par de clics.</p>
          </Link>
        </div>
      </main>
    </>
  );
}
