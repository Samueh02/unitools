import SEOMeta from '../../components/SEO/SEOMeta';

export default function Sobre() {
  return (
    <>
      <SEOMeta 
        title="Sobre la Plataforma | UniTools"
        description="Conoce más sobre UniTools, el proyecto creado para ayudar a estudiantes universitarios a organizar su vida académica gratis."
      />
      <main className="container fade-in" style={{ padding: '4rem 1.5rem', maxWidth: '800px' }}>
        <h1 style={{ marginBottom: '2rem' }}>Sobre UniTools</h1>
        <div className="card" style={{ padding: '2rem', lineHeight: '1.8' }}>
          <p>
            ¡Hola! Soy el creador de UniTools. Inicié este proyecto porque, como estudiante universitario,
            siempre sentía que faltaban herramientas sencillas, rápidas y gratuitas para calcular presupuestos de matrícula, llevar la cuenta
            de las faltas a clase y armar el horario sin pelearnos con Excel.
          </p>
          <p>
            <strong>Nuestra Misión:</strong> Simplificar la burocracia académica para que puedas centrarte en lo que de verdad importa: aprender (y disfrutar de la universidad).
          </p>
          <h2 style={{ marginTop: '2rem' }}>Por qué usar UniTools</h2>
          <ul style={{ marginLeft: '1.5rem', marginBottom: '1rem', color: 'var(--text-secondary)' }}>
            <li>No requiere registro.</li>
            <li>No guardamos tus datos en servidores (todo se queda en tu dispositivo).</li>
            <li>Es rápida, 100% móvil y gratuita.</li>
          </ul>
        </div>
      </main>
    </>
  );
}
