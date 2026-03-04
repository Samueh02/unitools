import SEOMeta from '../../components/SEO/SEOMeta';

export default function AvisoLegal() {
  return (
    <>
      <SEOMeta title="Aviso Legal | UniTools" description="Términos y condiciones de uso de UniTools." />
      <main className="container fade-in" style={{ padding: '4rem 1.5rem', maxWidth: '800px', lineHeight: '1.7' }}>
        <h1>Aviso Legal</h1>
        <p>
          UniTools es una herramienta de software libre/gratuita, proporcionada "tal cual", sin garantías explícitas o implícitas.
        </p>
        <h2>Exención de Responsabilidad</h2>
        <p>
          Los cálculos generados por la "Calculadora de Matrícula" son aproximaciones teóricas y pueden no reflejar el coste exacto 
          de cada Universidad, debido a que las tasas dependen de las Comunidades Autónomas, becas o recargos de cada centro.
          Por favor, verifica siempre la información con la secretaría de tu universidad.
        </p>
        <h2>Propiedad Intelectual</h2>
        <p>
          El diseño, estructura y algunos elementos gráficos pueden estar protegidos por derechos de autor o bajo licencias open-source.
        </p>
      </main>
    </>
  );
}
