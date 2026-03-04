import { useState } from 'react';
import { Plus, Trash2, Share2, ClipboardList, AlertTriangle } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import SEOMeta from '../components/SEO/SEOMeta';
import AdBanner from '../layout/AdBanner';
import { useAnalytics } from '../hooks/useAnalytics';

export default function ControlAsistencia() {
  const { trackEvent } = useAnalytics();
  
  const [subjects, setSubjects] = useLocalStorage('attendance_subjects', []);
  const [showAddForm, setShowAddForm] = useState(false);
  
  const [newSubject, setNewSubject] = useState({ 
    name: '', 
    totalClasses: 30, 
    attendedClasses: 30 
  });

  const handleAddSubject = (e) => {
    e.preventDefault();
    if (!newSubject.name.trim()) {
      newSubject.name = `Asignatura ${subjects.length + 1}`;
    }
    
    // Ensure attended is not > total
    const attended = Math.min(newSubject.attendedClasses, newSubject.totalClasses);
    
    setSubjects([...subjects, { ...newSubject, attendedClasses: attended, id: Date.now() }]);
    setNewSubject({ name: '', totalClasses: 30, attendedClasses: 30 });
    setShowAddForm(false);
    trackEvent('añadir_asignatura_asistencia');
  };

  const removeSubject = (id) => {
    setSubjects(subjects.filter(s => s.id !== id));
  };

  const updateAttendance = (id, change) => {
    setSubjects(subjects.map(s => {
      if (s.id === id) {
        const newAttended = Math.max(0, Math.min(s.totalClasses, s.attendedClasses + change));
        return { ...s, attendedClasses: newAttended };
      }
      return s;
    }));
  };

  const getPercentage = (attended, total) => {
    if (total === 0) return 0;
    return Math.round((attended / total) * 100);
  };

  const getColorClass = (percentage) => {
    if (percentage >= 80) return 'var(--accent-green)';
    if (percentage >= 60) return 'var(--accent-yellow)';
    return 'var(--accent-red)';
  };

  const shareResults = async () => {
    const text = `📊 Mi resumen de asistencia universitaria:\n\n` + 
      subjects.map(s => `- ${s.name}: ${getPercentage(s.attendedClasses, s.totalClasses)}%`).join('\n') +
      `\n\nControlado con UniTools.`;
      
    try {
      if (navigator.share) {
        await navigator.share({
          title: 'Mi Control de Asistencia',
          text: text,
          url: window.location.href
        });
        trackEvent('share_asistencia_native');
      } else {
        await navigator.clipboard.writeText(text + '\n' + window.location.href);
        alert('Resultados copiados al portapapeles');
        trackEvent('share_asistencia_clipboard');
      }
    } catch (err) {
      console.warn('Error sharing', err);
    }
  };

  return (
    <>
      <SEOMeta 
        title="Control de Asistencia Universitaria | UniTools"
        description="Calcula tu porcentaje de asistencia a clase automáticamente. Evita suspender por faltas y controla tus asignaturas fácilmente."
      />

      <main className="container" style={{ padding: '2rem 1.5rem', minHeight: '80vh' }}>
        <h1 className="text-center" style={{ fontSize: '2rem', marginBottom: '1rem' }}>
          Control de Asistencia
        </h1>
        <p className="text-center mb-8" style={{ maxWidth: '600px', margin: '0 auto 2rem' }}>
          Monitorea tus faltas. Mantén tu asistencia en verde {'>'}80% para evitar problemas de evaluación continua.
        </p>

        <AdBanner variant="top" />

        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          
          {/* Empty State */}
          {subjects.length === 0 && !showAddForm && (
            <div className="card fade-in text-center" style={{ padding: '4rem 2rem', borderStyle: 'dashed', backgroundColor: 'transparent' }}>
              <ClipboardList size={56} color="var(--border-color)" style={{ margin: '0 auto 1.5rem' }} />
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Todo en blanco</h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Añade tus asignaturas para llevar el control de a cuántas clases vas (y a cuáles no).</p>
              <button className="btn-primary" onClick={() => setShowAddForm(true)}>
                <Plus size={18} /> Añadir Primera Asignatura
              </button>
            </div>
          )}

          {/* Listado */}
          {subjects.length > 0 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
              {subjects.map(subject => {
                const pct = getPercentage(subject.attendedClasses, subject.totalClasses);
                const color = getColorClass(pct);
                
                return (
                  <div key={subject.id} className="card fade-in" style={{ position: 'relative', overflow: 'hidden' }}>
                    {/* Background Progress Bar */}
                    <div style={{ 
                      position: 'absolute', top: 0, left: 0, bottom: 0, 
                      width: `${pct}%`, 
                      backgroundColor: color, 
                      opacity: 0.1, 
                      zIndex: 0,
                      transition: 'width 0.3s ease, background-color 0.3s ease'
                    }}></div>
                    
                    <div className="flex-responsive" style={{ position: 'relative', zIndex: 1 }}>
                      <div style={{ flex: 1 }}>
                        <h3 style={{ fontSize: '1.125rem', marginBottom: '0.25rem' }}>{subject.name}</h3>
                        <p style={{ fontSize: '0.875rem', margin: 0 }}>
                          Asistencias: <strong>{subject.attendedClasses}</strong> / {subject.totalClasses}
                        </p>
                        
                        {pct < 75 && (
                          <p style={{ fontSize: '0.75rem', color: 'var(--accent-red)', marginTop: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.25rem', fontWeight: 500 }}>
                            <AlertTriangle size={12} /> Cuidado: Por debajo del 75% podrías perder la evaluación continua.
                          </p>
                        )}
                      </div>
                      
                      <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                        {/* Quick adjusters */}
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', backgroundColor: 'var(--bg-secondary)', padding: '0.25rem', borderRadius: 'var(--radius-md)' }}>
                          <button onClick={() => updateAttendance(subject.id, -1)} disabled={subject.attendedClasses <= 0} style={{ padding: '0.25rem 0.5rem', border: 'none', background: 'transparent', cursor: 'pointer', fontSize: '1.25rem', fontWeight: 600 }}>-</button>
                          <span style={{ fontSize: '0.875rem', minWidth: '40px', textAlign: 'center' }}>{subject.attendedClasses}</span>
                          <button onClick={() => updateAttendance(subject.id, 1)} disabled={subject.attendedClasses >= subject.totalClasses} style={{ padding: '0.25rem 0.5rem', border: 'none', background: 'transparent', cursor: 'pointer', fontSize: '1.25rem', fontWeight: 600 }}>+</button>
                        </div>
                        
                        <div style={{ fontSize: '1.5rem', fontWeight: 700, minWidth: '80px', textAlign: 'right', color }}>
                          {pct}%
                        </div>
                        
                        <button onClick={() => removeSubject(subject.id)} style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', opacity: 0.5, cursor: 'pointer' }}>
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Formulario */}
          {showAddForm && (
            <form onSubmit={handleAddSubject} className="card fade-in" style={{ border: '2px solid var(--border-color)', marginBottom: '2rem' }}>
              <h3 style={{ fontSize: '1.125rem', marginBottom: '1rem' }}>Añadir Asignatura</h3>
              <div className="responsive-grid-small" style={{ marginBottom: '1rem' }}>
                <div>
                  <label style={{ fontSize: '0.875rem', display: 'block', marginBottom: '0.25rem' }}>Nombre</label>
                  <input type="text" value={newSubject.name} onChange={e => setNewSubject({...newSubject, name: e.target.value})} placeholder="Ej. Programación I" />
                </div>
                <div>
                  <label style={{ fontSize: '0.875rem', display: 'block', marginBottom: '0.25rem' }}>Clases Totales Estimadas</label>
                  <input type="number" min="1" value={newSubject.totalClasses} onChange={e => setNewSubject({...newSubject, totalClasses: Number(e.target.value)})} />
                </div>
                <div>
                  <label style={{ fontSize: '0.875rem', display: 'block', marginBottom: '0.25rem' }}>Clases ya asistidas</label>
                  <input type="number" min="0" max={newSubject.totalClasses} value={newSubject.attendedClasses} onChange={e => setNewSubject({...newSubject, attendedClasses: Number(e.target.value)})} />
                </div>
              </div>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <button type="submit" className="btn-primary" style={{ flex: 1 }}>Guardar</button>
                <button type="button" className="btn-secondary" onClick={() => setShowAddForm(false)}>Cancelar</button>
              </div>
            </form>
          )}

          {/* Actions */}
          {subjects.length > 0 && (
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
              {!showAddForm && (
                <button className="btn-secondary" onClick={() => setShowAddForm(true)}>
                  <Plus size={18} /> Añadir otra
                </button>
              )}
              <button className="btn-primary" onClick={shareResults}>
                <Share2 size={18} /> Compartir Resumen
              </button>
            </div>
          )}
          
          <div style={{ marginTop: '3rem' }}>
            <AdBanner variant="middle" />
          </div>

        </div>
      </main>
    </>
  );
}
