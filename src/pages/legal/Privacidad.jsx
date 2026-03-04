import SEOMeta from '../../components/SEO/SEOMeta';

export default function Privacidad() {
  return (
    <>
      <SEOMeta 
        title="Política de Privacidad | UniTools"
        description="Conoce nuestra política de privacidad."
      />
      <main className="container fade-in" style={{ padding: '4rem 1.5rem', maxWidth: '800px', lineHeight: '1.7' }}>
        <h1>Política de Privacidad</h1>
        <p>Última actualización: {new Date().getFullYear()}</p>
        
        <h2>1. Datos que recopilamos</h2>
        <p>
          UniTools está diseñado para ser primordialmente <i>client-side</i> (procesado en el navegador). 
          Los datos que introduces en la calculadora de matrícula, el control de asistencia o el generador de horarios 
          se almacenan localmente en tu dispositivo (LocalStorage). No los transferimos ni los almacenamos en bases de datos externas.
        </p>

        <h2>2. Uso de Google Analytics</h2>
        <p>
          Utilizamos Google Analytics (GA4) para entender el tráfico de nuestro sitio, páginas más visitadas y cómo interactúas con la web.
          Esta recopilación solo se inicia si consientes explícitamente el uso de cookies en el banner de consentimiento correspondiente.
        </p>

        <h2>3. Uso de Google AdSense</h2>
        <p>
          UniTools utiliza anuncios a través de Google AdSense, también sujetos a tu consentimiento previo.
          Estos proveedores de terceros pueden usar cookies para publicar anuncios basados en tus visitas anteriores a nuestra web o a otros sitios de Internet.
        </p>
      </main>
    </>
  );
}
