import SEOMeta from '../../components/SEO/SEOMeta';
import { getCurrentYear } from '../../utils/date';
import { Link } from 'react-router-dom';
import AdBanner from '../../layout/AdBanner';

export default function BlogHorario() {
  const year = getCurrentYear();

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [{
      "@type": "Question",
      "name": "¿Cómo hacer un horario universitario gratis?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Puedes usar herramientas digitales como UniTools para crear visualmente un grid, definir colores por asignatura y exportar el resultado a PDF en segundos y gratis."
      }
    }]
  };

  return (
    <>
      <SEOMeta 
        title={`Cómo hacer un horario universitario paso a paso (${year})`}
        description="Aprende la mejor forma de organizar tu semana de estudios universitarios, evitar solapamientos y generar un diseño limpio y gratis."
        schema={faqSchema}
      />
      <main className="container fade-in" style={{ padding: '4rem 1.5rem', maxWidth: '800px', lineHeight: '1.8' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '1.5rem', lineHeight: '1.2' }}>
          Cómo hacer tu horario universitario perfecto
        </h1>
        
        {/* Featured Snippet block */}
        <p style={{ fontSize: '1.125rem', fontWeight: 500, marginBottom: '2rem', padding: '1.5rem', backgroundColor: 'var(--bg-secondary)', borderLeft: '4px solid var(--accent-blue)' }}>
          Hacer un horario universitario requiere cuadrar clases teóricas, laboratorios y seminarios. Para {year}, la mejor forma de hacerlo es utilizar herramientas digitales de <i>drag & drop</i> o formualarios rápidos que permiten usar códigos de color, detectar solapamientos y exportarlo como fondo de pantalla o documento PDF automáticamente.
        </p>

        <AdBanner variant="top" />

        <h2>El problema de los solapamientos</h2>
        <p>
          Especialmente si tienes asignaturas de diferentes cursos (segundas matrículas con nuevas asignaturas), tu principal enemigo serán los solapamientos de clases y los cambios de aula apresurados.
        </p>

        <div style={{ margin: '3rem 0', textAlign: 'center', backgroundColor: 'var(--bg-secondary)', padding: '2rem', borderRadius: 'var(--radius-lg)' }}>
          <h3 style={{ marginBottom: '1rem' }}>Diseña tu semana en 30 segundos</h3>
          <p style={{ marginBottom: '1.5rem' }}>No te pelees con Excel. Usa el generador oficial de UniTools para crear, previsualizar y exportar a imagen tu horario de clases.</p>
          <Link to="/generador-horario-universitario" className="btn-primary" style={{ padding: '1rem 2rem' }}>
            Abrir Generador de Horarios Gratuito
          </Link>
        </div>
        
        <AdBanner variant="middle" />

      </main>
    </>
  );
}
