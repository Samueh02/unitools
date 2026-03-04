import { Link } from 'react-router-dom';
import { GraduationCap, Menu, X } from 'lucide-react';
import { useState } from 'react';
import ThemeToggle from './ThemeToggle';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <header style={{ 
      borderBottom: '1px solid var(--border-color)', 
      backgroundColor: 'var(--bg-primary)',
      position: 'sticky',
      top: 0,
      zIndex: 50
    }}>
      <div className="container" style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        height: '4rem' 
      }}>
        {/* Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600, fontSize: '1.25rem' }}>
          <GraduationCap size={28} color="var(--accent-blue)" />
          <span>UniTools</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="desktop-nav">
          <Link to="/calculadora-matricula" className="nav-link">Calculadora</Link>
          <Link to="/control-asistencia-universidad" className="nav-link">Asistencia</Link>
          <Link to="/generador-horario-universitario" className="nav-link">Horarios</Link>
          <ThemeToggle />
        </nav>

        {/* Mobile menu button */}
        <div className="mobile-menu-btn">
          <ThemeToggle />
          <button onClick={toggleMenu} className="btn-secondary" style={{ padding: '0.5rem', marginLeft: '0.5rem' }}>
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div style={{ padding: '1rem', borderTop: '1px solid var(--border-color)', backgroundColor: 'var(--bg-primary)' }}>
          <nav style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <Link to="/calculadora-matricula" onClick={toggleMenu}>Calculadora</Link>
            <Link to="/control-asistencia-universidad" onClick={toggleMenu}>Asistencia</Link>
            <Link to="/generador-horario-universitario" onClick={toggleMenu}>Horarios</Link>
          </nav>
        </div>
      )}
    </header>
  );
}
