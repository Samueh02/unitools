import SEOMeta from '../../components/SEO/SEOMeta';
import { getCurrentYear } from '../../utils/date';
import { Link } from 'react-router-dom';
import AdBanner from '../../layout/AdBanner';

export default function BlogAsistencia() {
  const year = getCurrentYear();

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [{
      "@type": "Question",
      "name": "¿Cuál es el mínimo de asistencia obligatoria en la universidad?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Generalmente el mínimo de asistencia para conservar el derecho a evaluación continua es del 80%, pudiendo variar entre el 70% y el 85% según la universidad."
      }
    }]
  };

  return (
    <>
      <SEOMeta 
        title={`Mínimo de asistencia obligatoria en la universidad (${year})`}
        description="Faltar a clase tiene consecuencias. Descubre cuál es el porcentaje legal mínimo de asistencia para no perder el derecho a examen."
        schema={faqSchema}
      />
      <main className="container fade-in" style={{ padding: '4rem 1.5rem', maxWidth: '800px', lineHeight: '1.8' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '1.5rem', lineHeight: '1.2' }}>
          Mínimo de asistencia obligatoria en la universidad
        </h1>
        
        {/* Featured Snippet block */}
        <p style={{ fontSize: '1.125rem', fontWeight: 500, marginBottom: '2rem', padding: '1.5rem', backgroundColor: 'var(--bg-secondary)', borderLeft: '4px solid var(--accent-blue)' }}>
          En la mayoría de universidades españolas adaptadas al Espacio Europeo de Educación Superior (Plan Bolonia), la asistencia a clase es obligatoria para acceder a la evaluación continua. El porcentaje mínimo requerido se sitúa generalmente en el 80% del total de las horas lectivas.
        </p>

        <AdBanner variant="top" />

        <h2>Las consecuencias legales de no ir a clase</h2>
        <p>
          No alcanzar el porcentaje mínimo de asistencia implica la pérdida automática de la <strong>evaluación continua</strong>. Esto te obliga a presentarte a un "examen final" o "evaluación única" que suele ser más compleja ya que el examen valdrá el 100% de tu nota, sin contar trabajos o prácticas hechas durante el curso.
        </p>

        <div style={{ margin: '3rem 0', textAlign: 'center' }}>
          <h3>Un error de cálculo es fatal</h3>
          <p style={{ marginBottom: '1.5rem' }}>Lleva la cuenta automática de todas tus faltas. Te avisamos visualmente si tu porcentaje se vuelve peligroso.</p>
          <Link to="/control-asistencia-universidad" className="btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.125rem' }}>
            Acceder al Control de Asistencia
          </Link>
        </div>

        <AdBanner variant="middle" />

      </main>
    </>
  );
}
