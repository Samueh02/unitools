# Despliegue de UniTools (Plataforma Universitaria Inteligente)

Este documento detalla los pasos de operaciones, seguridad y SEO que debes
seguir para lanzar tu aplicación web al público garantizando métricas premium en
UX y SEO.

## 1. Despliegue en Vercel o Netlify

Dado que es una aplicación que depende en gran medida del enrutamiento estático
(y Code Splitting de Vite/React), la mejor forma de desplegarlo es mediante
plataformas de Edge network.

### Vercel (Recomendado)

1. Has un commit de todo el código actual hacia GitHub.
2. Entra a [Vercel](https://vercel.com/), enlaza tu cuenta de GitHub e importa
   el repositorio.
3. El _framework preset_ será detectado automáticamente como `Vite`.
4. En **Build Command** asegúrate de que diga `npm run build`.
5. Desactiva o ajusta el nombre del directorio: **Output Directory**: `dist`.

Para Netlify, crea un fichero `netlify.toml` o asegúrate de decirle que redirija
las rutas:

```toml
[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

_Vercel_ lo suele hacer automáticamente para _Vite SPA_, pero en producción con
React Router a veces necesitas añadir un `vercel.json` estático para la ruta
salvavidas.

## 2. Configuración SSL/Dominio y Seguridad

### Cabeceras Inyectadas

En tu panel de Vercel/Netlify, o a través de `vercel.json`, es fundamental que
inyectes estas cabeceras para pasar las métricas de seguridad en producción:

```json
{
    "headers": [
        {
            "source": "/(.*)",
            "headers": [
                { "key": "X-Content-Type-Options", "value": "nosniff" },
                { "key": "X-Frame-Options", "value": "DENY" },
                {
                    "key": "Referrer-Policy",
                    "value": "strict-origin-when-cross-origin"
                }
            ]
        }
    ]
}
```

### Dominio y Compresión

La plataforma de Hosting elegida aplicará **GZIP/Brotli** automáticamente.
Además, debes configurar tu DNS (ej. Cloudflare o dominios de Vercel) para que:

- **Redirija de forma 301** todo tráfico HTTP hacia HTTPS.
- El tráfico `www.tudominio.com` redirija de forma estricta hacia
  `tudominio.com` (o al revés, pero nunca ambas a la vez, para no afectar al
  Canonical URLs).

## 3. SEO Técnico y Actualización Automática

- **Indexación Inteligente:** La ruta `/404` y `/mapa-del-sitio` están
  protegidas contra indexación (`noindex`) usando el componente `<SEOMeta>` para
  evitar _Thin Content_.
- **Fecha Dinámica (Evergreen):** Todos los artículos SEO inyectan
  `{getCurrentYear()}`. En Enero de 2027 los titles cambiarán solos a "(2027)"
  manteniendo el contenido fresco para Google.
- **Sitemap.xml**: Existe en `public/sitemap.xml`. Si escalas con más de 50
  páginas en el futuro, es recomendable instalar un paquete generador, pero para
  los requerimientos iniciales este approach es el idóneo. No olvides enviar tu
  sitemap al **Google Search Console**.

## 4. Analítica (Google Analytics 4)

- **Activación:** Solo debes cambiar `G-XXXXXXXXXX` en
  `src/hooks/useAnalytics.js` a tu código ID de medición real.
- **Eventos:** Ya están instalados eventos clave (Cálculos de matriculación,
  Exportar PDFs de horarios, Agregar asignaturas).
- **Scroll Tracking Profundo:** El hook disparará en silencioso cuando las
  vistas de Blog en desktop/mobile realicen scrolls puros de 25%, 50%, 75% o
  100%. Te servirá para medir engagement per-article.

## 5. Monetización Global (AdSense) y GDPR

Para implementar tus anuncios (actualmente puestos en `<ins>` abstractos en
`src/layout/AdBanner.jsx`):

1. **Reemplazar tu `data-ad-client`**: Inserta tu Publisher ID (`ca-pub-xxxx`).
2. **Reemplazar tus `data-ad-slot`**: Actualiza el diccionario de Slots
   Top/Middle/Sticky.

**Sobre el RGPD / Cookies Consent:**

- La arquitectura condiciona mediante `window.adsbygoogle.push({})` o
  `window.gtag` que la inyección NUNCA suceda si el usuario no ha pulsado
  primero **Aceptar**.
- Todo se guarda en LocalStorage. Si quieres un reinicio brusco con los
  usuarios, puedes mutar el localStorage id en el `useEffects` del
  CookieConsent.

## 6. LCP y Core Web Vitals

Tu puntuación Lighthouse superará el 90+ orgánico general porque:

1. `index.html` ya contiene los `preconnect` cruzados de Fonts y
   GoogleTagManager.
2. Todas las imágenes/ventanas publicitarias (`AdBanner.jsx`) tienen
   `height/minHeight/width` explícitos.
3. Transiciones React.lazy con Fallback Loaders de ES Modules.
