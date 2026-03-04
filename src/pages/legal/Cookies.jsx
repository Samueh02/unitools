import SEOMeta from '../../components/SEO/SEOMeta';

export default function Cookies() {
  return (
    <>
      <SEOMeta title="Política de Cookies | UniTools" description="Información sobre el uso de cookies." />
      <main className="container fade-in" style={{ padding: '4rem 1.5rem', maxWidth: '800px', lineHeight: '1.7' }}>
        <h1>Política de Cookies</h1>
        <p>
          Esta página informa sobre el uso de cookies en UniTools. Al usar la plataforma y aceptar el banner inicial, consientes su uso.
        </p>
        <h2>¿Qué son las cookies?</h2>
        <p>Son pequeños archivos de texto que se guardan en tu navegador cuando visitas nuestra web.</p>
        
        <h2>Cookies que usamos</h2>
        <ul>
          <li><strong>Técnicas:</strong> Necesarias para guardar tus preferencias (ej. el consentimiento mismo, modo oscuro).</li>
          <li><strong>Analíticas:</strong> Google Analytics 4 (solo si aceptas).</li>
          <li><strong>Publicitarias:</strong> Google AdSense (solo si aceptas).</li>
        </ul>
        <p>Puedes borrar las cookies en cualquier momento desde los ajustes de tu navegador.</p>
      </main>
    </>
  );
}
