import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';

const DOMAIN = 'https://tudominio.com';

export default function SEOMeta({ 
  title, 
  description, 
  noindex = false, 
  schema = null 
}) {
  const location = useLocation();
  const canonicalUrl = `${DOMAIN}${location.pathname === '/' ? '' : location.pathname}`;
  const ogImage = `${DOMAIN}/og-image.jpg`;

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      
      {/* Index control */}
      {noindex ? (
        <meta name="robots" content="noindex, follow" />
      ) : (
        <meta name="robots" content="index, follow" />
      )}

      {/* Canonical URL */}
      <link rel="canonical" href={canonicalUrl} />

      {/* Hreflang Tags for future i18n */}
      <link rel="alternate" hreflang="es-ES" href={`${DOMAIN}/es${location.pathname === '/' ? '' : location.pathname}`} />
      <link rel="alternate" hreflang="es-MX" href={`${DOMAIN}/mx${location.pathname === '/' ? '' : location.pathname}`} />
      <link rel="alternate" hreflang="x-default" href={canonicalUrl} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content="website" />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImage} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={canonicalUrl} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />

      {/* JSON-LD Schema */}
      {schema && (
        <script type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      )}
    </Helmet>
  );
}
