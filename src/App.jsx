import { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './layout/Header';
import Footer from './layout/Footer';
import CookieConsent from './layout/CookieConsent';
import { useAnalytics } from './hooks/useAnalytics';
import { Analytics } from "@vercel/analytics/react";

const Home = lazy(() => import('./pages/Home'));
const NotFound = lazy(() => import('./pages/NotFound'));
const SitemapHtml = lazy(() => import('./pages/SitemapHtml'));

// Tools
const CalculadoraMatricula = lazy(() => import('./pages/CalculadoraMatricula'));
const ControlAsistencia = lazy(() => import('./pages/ControlAsistencia'));
const GeneradorHorarios = lazy(() => import('./pages/GeneradorHorarios'));

// Legal
const Sobre = lazy(() => import('./pages/legal/Sobre'));
const Contacto = lazy(() => import('./pages/legal/Contacto'));
const Privacidad = lazy(() => import('./pages/legal/Privacidad'));
const Cookies = lazy(() => import('./pages/legal/Cookies'));
const AvisoLegal = lazy(() => import('./pages/legal/AvisoLegal'));

// Blog
const BlogPrecio = lazy(() => import('./pages/blog/BlogPrecio'));
const BlogSegundaMatricula = lazy(() => import('./pages/blog/BlogSegundaMatricula'));
const BlogAsistencia = lazy(() => import('./pages/blog/BlogAsistencia'));
const BlogHorario = lazy(() => import('./pages/blog/BlogHorario'));

const PageLoader = () => (
  <div className="container" style={{ padding: '4rem 1.5rem' }}>
    <div className="skeleton" style={{ height: '3rem', width: '50%', marginBottom: '2rem' }}></div>
    <div className="skeleton" style={{ height: '1.5rem', width: '80%', marginBottom: '1rem' }}></div>
    <div className="skeleton" style={{ height: '1.5rem', width: '70%', marginBottom: '2rem' }}></div>
    <div className="skeleton" style={{ height: '300px', width: '100%', borderRadius: '0.75rem' }}></div>
  </div>
);

function App() {
  useAnalytics();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Header />
      
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/calculadora-matricula" element={<CalculadoraMatricula />} />
          <Route path="/control-asistencia-universidad" element={<ControlAsistencia />} />
          <Route path="/generador-horario-universitario" element={<GeneradorHorarios />} />

          {/* Legal Pages */}
          <Route path="/sobre-la-plataforma" element={<Sobre />} />
          <Route path="/contacto" element={<Contacto />} />
          <Route path="/privacidad" element={<Privacidad />} />
          <Route path="/cookies" element={<Cookies />} />
          <Route path="/aviso-legal" element={<AvisoLegal />} />
          <Route path="/mapa-del-sitio" element={<SitemapHtml />} />

          {/* Blog Pages */}
          <Route path="/precio-creditos-universidad-espana" element={<BlogPrecio />} />
          <Route path="/cuanto-cuesta-segunda-matricula" element={<BlogSegundaMatricula />} />
          <Route path="/minimo-asistencia-universidad" element={<BlogAsistencia />} />
          <Route path="/como-hacer-horario-universitario" element={<BlogHorario />} />
          
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>

      <Footer />
      <CookieConsent />
      <Analytics />
    </div>
  );
}

export default App;
