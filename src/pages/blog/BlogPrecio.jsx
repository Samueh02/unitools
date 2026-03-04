import SEOMeta from '../../components/SEO/SEOMeta';
import { getCurrentYear } from '../../utils/date';
import { Link } from 'react-router-dom';
import AdBanner from '../../layout/AdBanner';

export default function BlogPrecio() {
  const year = getCurrentYear();

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [{
      "@type": "Question",
      "name": "¿Cuál es el precio medio de un crédito universitario?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "El precio medio de un crédito en primera matrícula en España ronda los 15-20€, dependiendo fuertemente de la Comunidad Autónoma y el grado escogido."
      }
    }]
  };

  return (
    <>
      <SEOMeta 
        title={`Precio de los créditos en la Universidad en España (${year})`}
        description={`Descubre cuánto cuesta realmente matricularse en la universidad este ${year}. Analizamos precios por crédito, tasas y variaciones por comunidad.`}
        schema={faqSchema}
      />
      <main className="container fade-in" style={{ padding: '4rem 1.5rem', maxWidth: '800px', lineHeight: '1.8' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '1.5rem', lineHeight: '1.2' }}>
          Precio de los créditos en la Universidad en España ({year})
        </h1>
        
        {/* Featured Snippet block */}
        <p style={{ fontSize: '1.125rem', fontWeight: 500, marginBottom: '2rem', padding: '1.5rem', backgroundColor: 'var(--bg-secondary)', borderLeft: '4px solid var(--accent-blue)' }}>
          El precio de un crédito universitario en España durante {year} oscila entre los 11€ y los 23€ en universidades públicas para la primera matrícula. El coste final de un curso completo (60 créditos) varía desde los 700€ en Andalucía hasta más de 1.300€ en Madrid o Cataluña.
        </p>

        <AdBanner variant="top" />

        <h2>Diferencias por Comunidades Autónomas</h2>
        <p>
          En España, las tasas académicas son fijadas por los Gobiernos Autonómicos dentro de unas horquillas pactadas o límites máximos. Históricamente, Madrid y Cataluña tienen los precios más altos, mientras que Andalucía, Galicia y Canarias se mantienen en la franja más económica.
        </p>

        <div style={{ margin: '3rem 0', textAlign: 'center' }}>
          <h3>¿Quieres calcular tu caso exacto?</h3>
          <p style={{ marginBottom: '1.5rem' }}>Utiliza nuestra calculadora gratuita para estimar tu matrícula incluyendo recargos.</p>
          <Link to="/calculadora-matricula" className="btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.125rem' }}>
            Ir a la Calculadora de Matrícula
          </Link>
        </div>

        <h2>Tipos de Estudio y Experimentalidad</h2>
        <p>
          No es lo mismo estudiar Derecho que Medicina. Los grados se dividen en diferentes "grados de experimentalidad". Las carreras universitarias del área de Ciencias de la Salud o Ingenierías requieren laboratorios y materiales, por lo que el precio por crédito siempre será superior a las de la rama de Ciencias Sociales.
        </p>
        
        <AdBanner variant="middle" />

        <h2>Preguntas Frecuentes (FAQ)</h2>
        <h3>¿Cuánto subirán los precios el próximo curso?</h3>
        <p>
          Actualmente existe una tendencia a la regularización y bajada de tasas en las comunidades más caras para igualar la media nacional. Es raro ver subidas bruscas en las tasas de primera matrícula.
        </p>

      </main>
    </>
  );
}
