import { useState, useRef } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { Calendar, Download, FileImage, Plus, Trash2, Clock, MapPin } from 'lucide-react';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import SEOMeta from '../components/SEO/SEOMeta';
import AdBanner from '../layout/AdBanner';
import { useAnalytics } from '../hooks/useAnalytics';

const DAYS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes'];
const HOURS = Array.from({ length: 15 }, (_, i) => i + 8); // 8:00 to 22:00

const COLORS = [
  '#3b82f6', '#ef4444', '#22c55e', '#eab308', 
  '#a855f7', '#ec4899', '#f97316', '#14b8a6'
];

export default function GeneradorHorarios() {
  const { trackEvent } = useAnalytics();
  const scheduleRef = useRef(null);
  
  const [classes, setClasses] = useLocalStorage('schedule_classes', []);
  const [showAddForm, setShowAddForm] = useState(false);
  
  const [newClass, setNewClass] = useState({
    subject: '',
    day: 'Lunes',
    startHour: '08:00',
    endHour: '10:00',
    room: '',
    color: COLORS[0]
  });

  const handleAddClass = (e) => {
    e.preventDefault();
    if (!newClass.subject.trim()) {
      alert("Introduce el nombre de la asignatura");
      return;
    }
    
    setClasses([...classes, { ...newClass, id: Date.now() }]);
    setShowAddForm(false);
    trackEvent('añadir_clase_horario');
  };

  const removeClass = (id) => {
    setClasses(classes.filter(c => c.id !== id));
  };

  const loadTemplate = (type) => {
    if (classes.length > 0 && !confirm('Esto borrará tu horario actual. ¿Continuar?')) return;
    
    let template = [];
    if (type === 'morning') {
      template = [
        { id: 1, subject: 'Asignatura 1', day: 'Lunes', startHour: '08:00', endHour: '10:00', room: 'Aula 1', color: COLORS[0] },
        { id: 2, subject: 'Asignatura 2', day: 'Lunes', startHour: '10:00', endHour: '12:00', room: 'Aula 2', color: COLORS[1] },
        { id: 3, subject: 'Asignatura 3', day: 'Martes', startHour: '09:00', endHour: '11:00', room: 'Aula 3', color: COLORS[2] },
        { id: 4, subject: 'Asignatura 4', day: 'Miércoles', startHour: '08:00', endHour: '10:00', room: 'Aula 4', color: COLORS[3] },
      ];
    } else if (type === 'afternoon') {
      template = [
        { id: 1, subject: 'Asignatura 1', day: 'Lunes', startHour: '15:00', endHour: '17:00', room: 'Aula 1', color: COLORS[0] },
        { id: 2, subject: 'Asignatura 2', day: 'Lunes', startHour: '17:00', endHour: '19:00', room: 'Aula 2', color: COLORS[1] },
        { id: 3, subject: 'Asignatura 3', day: 'Martes', startHour: '16:00', endHour: '18:00', room: 'Aula 3', color: COLORS[2] },
        { id: 4, subject: 'Asignatura 4', day: 'Miércoles', startHour: '15:00', endHour: '17:00', room: 'Aula 4', color: COLORS[3] },
      ];
    }
    setClasses(template);
    trackEvent('cargar_plantilla_horario', { type });
  };

  const exportPDF = async () => {
    if (!scheduleRef.current) return;
    try {
      const canvas = await html2canvas(scheduleRef.current, { scale: 2 });
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('landscape', 'mm', 'a4');
      
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save('Mi_Horario_Universitario.pdf');
      trackEvent('export_horario_pdf');
    } catch (err) {
      console.error("Error exporting PDF", err);
    }
  };

  const exportPNG = async () => {
    if (!scheduleRef.current) return;
    try {
      const canvas = await html2canvas(scheduleRef.current, { scale: 2 });
      const link = document.createElement('a');
      link.download = 'Mi_Horario_Universitario.png';
      link.href = canvas.toDataURL('image/png');
      link.click();
      trackEvent('export_horario_png');
    } catch (err) {
      console.error("Error exporting PNG", err);
    }
  };

  // Helper to place classes in grid correctly based on time
  const convertTimeToGridRow = (timeStr) => {
    const [h, m] = timeStr.split(':').map(Number);
    // Grid starts at 8:00 (row 2). Every hour is 2 slots (so 30 min intervals).
    const startOffset = (h - 8) * 2;
    const minOffset = m >= 30 ? 1 : 0;
    return 2 + startOffset + minOffset;
  };

  return (
    <>
      <SEOMeta 
        title="Generador de Horarios Universitarios | Exportar a PDF"
        description="Crea tu horario de clases, añade aulas, distingue por colores y descárgalo en PDF o PNG totalmente gratis."
      />

      <main className="container" style={{ padding: '2rem 1.5rem', minHeight: '80vh' }}>
        <h1 className="text-center" style={{ fontSize: '2rem', marginBottom: '1rem' }}>
          Generador de Horarios
        </h1>
        <p className="text-center mb-8" style={{ maxWidth: '600px', margin: '0 auto 2rem' }}>
          Construye tu semana visualmente y descárgala en tu móvil o como documento PDF.
        </p>

        <AdBanner variant="top" />

        <div className="sidebar-grid">
          
          {/* Controls Panel */}
          <div className="card fade-in" style={{ position: 'sticky', top: '5rem' }}>
            <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>Controles</h2>
            
            <button className="btn-primary" onClick={() => setShowAddForm(!showAddForm)} style={{ width: '100%', marginBottom: '1rem' }}>
              <Plus size={18} /> Añadir Clase
            </button>

            {classes.length > 0 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1rem' }}>
                <button className="btn-secondary" onClick={exportPDF}>
                  <Download size={18} /> Exportar PDF
                </button>
                <button className="btn-secondary" onClick={exportPNG}>
                  <FileImage size={18} /> Exportar PNG
                </button>
                <button className="btn-secondary" onClick={() => { if(confirm('¿Borrar todo el horario?')) setClasses([]) }} style={{ color: 'var(--accent-red)' }}>
                  <Trash2 size={18} /> Limpiar Horario
                </button>
              </div>
            )}

            <div style={{ marginTop: '2rem', paddingTop: '1rem', borderTop: '1px solid var(--border-color)' }}>
              <h3 style={{ fontSize: '0.875rem', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Plantillas Rápidas</h3>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button className="btn-secondary" onClick={() => loadTemplate('morning')} style={{ flex: 1, fontSize: '0.75rem', padding: '0.25rem' }}>Turno Mañana</button>
                <button className="btn-secondary" onClick={() => loadTemplate('afternoon')} style={{ flex: 1, fontSize: '0.75rem', padding: '0.25rem' }}>Turno Tarde</button>
              </div>
            </div>
          </div>

          {/* Schedule Canvas Container */}
          <div>
            {/* Add Form Overlay / Modal */}
            {showAddForm && (
              <form onSubmit={handleAddClass} className="card fade-in" style={{ marginBottom: '2rem', border: '2px solid var(--accent-blue)' }}>
                <h3 style={{ fontSize: '1.125rem', marginBottom: '1rem' }}>Detalles de la Clase</h3>
                <div className="responsive-grid-small" style={{ marginBottom: '1rem' }}>
                  <div style={{ gridColumn: '1 / -1' }}>
                    <label>Asignatura</label>
                    <input type="text" value={newClass.subject} onChange={e => setNewClass({...newClass, subject: e.target.value})} required />
                  </div>
                  <div>
                    <label>Día</label>
                    <select value={newClass.day} onChange={e => setNewClass({...newClass, day: e.target.value})}>
                      {DAYS.map(d => <option key={d} value={d}>{d}</option>)}
                    </select>
                  </div>
                  <div>
                    <label>Aula (Opcional)</label>
                    <input type="text" value={newClass.room} onChange={e => setNewClass({...newClass, room: e.target.value})} placeholder="Ej. A.02" />
                  </div>
                  <div>
                    <label>Hora Inicio</label>
                    <input type="time" value={newClass.startHour} onChange={e => setNewClass({...newClass, startHour: e.target.value})} step="1800" required />
                  </div>
                  <div>
                    <label>Hora Fin</label>
                    <input type="time" value={newClass.endHour} onChange={e => setNewClass({...newClass, endHour: e.target.value})} step="1800" required />
                  </div>
                  <div style={{ gridColumn: '1 / -1' }}>
                    <label>Color</label>
                    <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
                      {COLORS.map(c => (
                        <button 
                          key={c} 
                          type="button"
                          onClick={() => setNewClass({...newClass, color: c})}
                          style={{ 
                            width: '24px', height: '24px', borderRadius: '50%', 
                            backgroundColor: c, border: newClass.color === c ? '2px solid var(--text-primary)' : 'none',
                            cursor: 'pointer'
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '1rem' }}>
                  <button type="submit" className="btn-primary">Guardar Clase</button>
                  <button type="button" className="btn-secondary" onClick={() => setShowAddForm(false)}>Cancelar</button>
                </div>
              </form>
            )}

            {/* Empty State */}
            {classes.length === 0 && !showAddForm && (
              <div className="card fade-in text-center" style={{ padding: '4rem 2rem', borderStyle: 'dashed', backgroundColor: 'transparent' }}>
                <Calendar size={56} color="var(--border-color)" style={{ margin: '0 auto 1.5rem' }} />
                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Tu horario está vacío</h3>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Añade clases manualmente o usa una plantilla rápida para empezar a organizarte.</p>
                <button className="btn-primary" onClick={() => setShowAddForm(true)}>
                  <Plus size={18} /> Crear Primera Clase
                </button>
              </div>
            )}

            {/* Schedule CSS Grid */}
            {classes.length > 0 && (
              <div 
                className="card schedule-container fade-in" 
                style={{ 
                  overflowX: 'auto', 
                  backgroundColor: 'var(--bg-primary)', 
                  padding: '0' 
                }}
              >
                {/* Mover el ref AQUÍ adentro evita que html2canvas recorte la parte scrolleable en móvil */}
                <div ref={scheduleRef} style={{ padding: '1rem', backgroundColor: 'var(--bg-primary)', minWidth: '700px' }}>
                  <div style={{ 
                    display: 'grid', 
                    gridTemplateColumns: `60px repeat(${DAYS.length}, minmax(120px, 1fr))`,
                    gridTemplateRows: `40px repeat(${HOURS.length * 2}, 30px)`,
                    gap: '1px',
                    backgroundColor: 'var(--border-color)',
                    border: '1px solid var(--border-color)'
                  }}>
                  {/* Empty top-left cell */}
                  <div style={{ backgroundColor: 'var(--bg-secondary)' }}></div>
                  
                  {/* Days Headers */}
                  {DAYS.map(day => (
                    <div key={day} style={{ 
                      backgroundColor: 'var(--bg-secondary)', 
                      fontWeight: 600, 
                      textAlign: 'center', 
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'center' 
                    }}>{day}</div>
                  ))}

                  {/* Hours and Grid Lines */}
                  {HOURS.map((hour, i) => (
                    <div key={hour} style={{ 
                      gridColumn: 1, 
                      gridRow: `span 2`, 
                      backgroundColor: 'var(--bg-secondary)', 
                      textAlign: 'center', 
                      display: 'flex', 
                      alignItems: 'flex-start', 
                      justifyContent: 'center',
                      fontSize: '0.75rem',
                      paddingTop: '0.25rem',
                      color: 'var(--text-secondary)'
                    }}>
                      {hour}:00
                    </div>
                  ))}

                  {/* Empty Cells for visual grid */}
                  {Array.from({ length: HOURS.length * 2 * DAYS.length }).map((_, i) => (
                    <div key={`cell-${i}`} style={{ backgroundColor: 'var(--bg-primary)' }}></div>
                  ))}

                  {/* Classes Blocks */}
                  {classes.map(c => {
                    const startRow = convertTimeToGridRow(c.startHour);
                    const endRow = convertTimeToGridRow(c.endHour);
                    const colIndex = DAYS.indexOf(c.day) + 2; // +1 for 1-index, +1 for hours column
                    
                    return (
                      <div key={c.id} style={{
                        gridColumn: colIndex,
                        gridRow: `${startRow} / ${endRow}`,
                        backgroundColor: c.color,
                        color: '#fff',
                        padding: '0.25rem 0.5rem',
                        borderRadius: '4px',
                        margin: '2px',
                        fontSize: '0.75rem',
                        boxShadow: 'var(--shadow-sm)',
                        display: 'flex',
                        flexDirection: 'column',
                        overflow: 'hidden',
                        position: 'relative'
                      }}>
                        <div style={{ fontWeight: 600, marginBottom: '0.25rem' }}>{c.subject}</div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', opacity: 0.9 }}>
                          <Clock size={10} /> {c.startHour} - {c.endHour}
                        </div>
                        {c.room && (
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', opacity: 0.9, marginTop: 'auto' }}>
                            <MapPin size={10} /> {c.room}
                          </div>
                        )}
                        <button 
                          onClick={(e) => { e.stopPropagation(); removeClass(c.id); }}
                          style={{ position: 'absolute', top: '2px', right: '2px', background: 'none', border: 'none', color: '#fff', opacity: 0.5, cursor: 'pointer' }}
                          title="Eliminar clase"
                        >
                          <X size={12} />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
          </div>
        </div>

        <div style={{ marginTop: '3rem' }}>
          <AdBanner variant="middle" />
        </div>
      </main>
    </>
  );
}

const X = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18"></line>
    <line x1="6" y1="6" x2="18" y2="18"></line>
  </svg>
);
