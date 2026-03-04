import SEOMeta from '../../components/SEO/SEOMeta';
import { getCurrentYear } from '../../utils/date';
import { Link } from 'react-router-dom';
import AdBanner from '../../layout/AdBanner';

export default function BlogSegundaMatricula() {
  const year = getCurrentYear();

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [{
      "@type": "Question",
      "name": "¿Cuánto se paga en la 2ª y 3ª matrícula?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "La segunda matrícula suele recargar un 50% extra sobre el precio base. La tercera matrícula llega a duplicar o triplicar el precio original."
      }
    }]
  };

  return (
    <>
      <SEOMeta 
        title={`¿Cuánto cuesta la segunda y tercera matrícula universitaria? | ${year}`}
        description="Analizamos el coste y los recargos de suspender asignaturas en la universidad pública. Precios y multiplicadores de segunda a cuarta matrícula."
        schema={faqSchema}
      />
      <main className="container fade-in" style={{ padding: '4rem 1.5rem', maxWidth: '800px', lineHeight: '1.8' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '1.5rem', lineHeight: '1.2' }}>
          ¿Cuánto cuesta la 2ª, 3ª y 4ª matrícula en la Universidad?
        </h1>
        
        {/* Featured Snippet block */}
        <p style={{ fontSize: '1.125rem', fontWeight: 500, marginBottom: '2rem', padding: '1.5rem', backgroundColor: 'var(--bg-secondary)', borderLeft: '4px solid var(--accent-blue)' }}>
          En {year}, el precio de una segunda matrícula en la universidad pública española sufre un recargo aproximado del 50%. A partir de la tercera matrícula, el coste del crédito se multiplica por dos o incluso más, llegando en la cuarta matrícula a pagarse el 100% del coste real del puesto escolar.
        </p>

        <AdBanner variant="top" />

        <h2>El castigo por suspender</h2>
        <p>
          El sistema universitario público español está fuertemente subvencionado. Cuando un alumno se matricula por primera vez, paga solo entre el 15% y el 25% del coste real de esos estudios. Sin embargo, al suspender y tener que matricularse de nuevo (segunda matrícula), la subvención estatal se reduce drásticamente.
        </p>

        <div style={{ margin: '3rem 0', textAlign: 'center', backgroundColor: 'var(--bg-secondary)', padding: '2rem', borderRadius: 'var(--radius-lg)' }}>
          <h3 style={{ marginBottom: '1rem' }}>Saca cuentas y evita sustos</h3>
          <p style={{ marginBottom: '1.5rem' }}>Nuestra calculadora ya incorpora los multiplicadores oficiales. Descubre a cuánto asciende tu deuda si no apruebas esa asignatura.</p>
          <Link to="/calculadora-matricula" className="btn-primary" style={{ padding: '1rem 2rem' }}>
            Calculadora con Recargos
          </Link>
        </div>

        <h2>Multiplicadores Comunes en {year}</h2>
        <ul>
          <li><strong>Primera matrícula:</strong> Precio regulado (100% de la tarifa pública).</li>
          <li><strong>Segunda matrícula:</strong> Multiplicador x1.5 (150% de la tarifa base aprox).</li>
          <li><strong>Tercera matrícula:</strong> Multiplicador x2.5 o x3.</li>
          <li><strong>Cuarta matrícula:</strong> Pago completo sin subvención (Multiplier x4 o x5).</li>
        </ul>
        
        <AdBanner variant="middle" />

      </main>
    </>
  );
}
