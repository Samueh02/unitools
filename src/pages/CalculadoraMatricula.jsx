import { useState } from 'react';
import { Plus, Trash2, Share2, Info, Calculator } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import SEOMeta from '../components/SEO/SEOMeta';
import AdBanner from '../layout/AdBanner';
import { useAnalytics } from '../hooks/useAnalytics';

export default function CalculadoraMatricula() {
  const { trackEvent } = useAnalytics();
  
  const [globalPrice, setGlobalPrice] = useLocalStorage('calc_price', 15.5);
  const [globalFees, setGlobalFees] = useLocalStorage('calc_fees', 35);
  
  const [subjects, setSubjects] = useLocalStorage('calc_subjects', []);
  
  const [showAddForm, setShowAddForm] = useState(false);
  const [newSubject, setNewSubject] = useState({ name: '', credits: 6, times: 1 });

  const multipliers = {
    1: 1,      // Primera matrícula
    2: 1.5,    // Segunda matrícula
    3: 2.5,    // Tercera matrícula o más
  };

  const handleAddSubject = (e) => {
    e.preventDefault();
    if (!newSubject.name.trim()) {
      newSubject.name = `Asignatura ${subjects.length + 1}`;
    }
    
    setSubjects([...subjects, { ...newSubject, id: Date.now() }]);
    setNewSubject({ name: '', credits: 6, times: 1 });
    setShowAddForm(false);
    trackEvent('añadir_asignatura_matricula');
  };

  const removeSubject = (id) => {
    setSubjects(subjects.filter(s => s.id !== id));
  };

  const calculateSubjectCost = (subject) => {
    const multiplier = multipliers[Math.min(subject.times, 3)] || 1;
    return subject.credits * globalPrice * multiplier;
  };

  const totalCredits = subjects.reduce((sum, s) => sum + Number(s.credits), 0);
  const totalSubjectCost = subjects.reduce((sum, s) => sum + calculateSubjectCost(s), 0);
  const finalTotal = totalSubjectCost + Number(globalFees);

  const resetCalculator = () => {
    if (confirm('¿Estás seguro de que quieres reiniciar la calculadora?')) {
      setSubjects([]);
      setGlobalPrice(15.5);
      setGlobalFees(35);
    }
  };

  const shareResults = async () => {
    const text = `💸 Mi matrícula para este semestre asciende a ${finalTotal.toFixed(2)}€ por ${totalCredits} créditos universitarios.\n\nCalculado en UniTools.`;
    try {
      if (navigator.share) {
        await navigator.share({
          title: 'Cálculo de Matrícula',
          text: text,
          url: window.location.href
        });
        trackEvent('share_matricula_native');
      } else {
        await navigator.clipboard.writeText(text + '\n' + window.location.href);
        alert('Resultados copiados al portapapeles');
        trackEvent('share_matricula_clipboard');
      }
    } catch (err) {
      console.warn('Error sharing', err);
    }
  };

  return (
    <>
      <SEOMeta 
        title="Calculadora Precio Matrícula Universidad (Créditos) | UniTools"
        description="Calcula gratis y al instante cuánto te va a costar la matrícula universitaria basándote en precios de créditos, tasas y los multiplicadores de segunda o tercera matrícula."
      />

      <main className="container" style={{ padding: '2rem 1.5rem', minHeight: '80vh' }}>
        <h1 className="text-center" style={{ fontSize: '2rem', marginBottom: '1rem' }}>
          Calculadora de Coste de Matrícula
        </h1>
        <p className="text-center mb-8" style={{ maxWidth: '600px', margin: '0 auto 2rem' }}>
          Configura el precio base y añade asignaturas. Calcula recargos por 2ª matrícula en segundos.
        </p>

        <AdBanner variant="top" />

        <div className="responsive-grid">
          
          {/* Columna Izquierda: Configuración y Asignaturas */}
          <section>
            <div className="card mb-4 fade-in">
              <h2 style={{ fontSize: '1.25rem' }}>Configuración Base</h2>
              <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                <div style={{ flex: 1 }}>
                  <label style={{ display: 'block', fontSize: '0.875rem', marginBottom: '0.25rem' }}>Precio Crédito 1ª Mat. (€)</label>
                  <input 
                    type="number" 
                    step="0.01"
                    value={globalPrice} 
                    onChange={e => setGlobalPrice(Number(e.target.value))} 
                  />
                </div>
                <div style={{ flex: 1 }}>
                  <label style={{ display: 'block', fontSize: '0.875rem', marginBottom: '0.25rem' }}>Tasas Adicionales (€)</label>
                  <input 
                    type="number" 
                    step="0.01"
                    value={globalFees} 
                    onChange={e => setGlobalFees(Number(e.target.value))} 
                  />
                </div>
              </div>
              <div style={{ marginTop: '0.5rem', fontSize: '0.75rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                <Info size={14} /> Los precios dependen de cada Universidad Autónoma.
              </div>
            </div>

            <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem', marginTop: '2rem' }}>Tus Asignaturas</h2>

            {/* Empty State */}
            {subjects.length === 0 && !showAddForm && (
              <div className="card fade-in" style={{ textAlign: 'center', padding: '3rem 1.5rem', borderStyle: 'dashed', backgroundColor: 'transparent' }}>
                <Calculator size={48} color="var(--border-color)" style={{ margin: '0 auto 1rem' }} />
                <h3 style={{ fontSize: '1.125rem' }}>Aún no hay datos</h3>
                <p style={{ fontSize: '0.875rem', marginBottom: '1.5rem' }}>Añade tu primera asignatura para empezar el cálculo.</p>
                <button className="btn-primary" onClick={() => setShowAddForm(true)}>
                  <Plus size={18} /> Añadir Asignatura
                </button>
              </div>
            )}

            {/* Listado de asignaturas */}
            {subjects.length > 0 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1rem' }}>
                {subjects.map(subject => (
                  <div key={subject.id} className="card fade-in" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem' }}>
                    <div>
                      <div style={{ fontWeight: 500 }}>{subject.name}</div>
                      <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                        {subject.credits} cr. | {subject.times}ª matrícula
                        {subject.times > 1 && <span style={{ color: 'var(--accent-red)', marginLeft: '0.5rem' }}>(x{multipliers[Math.min(subject.times, 3)]})</span>}
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                      <span style={{ fontWeight: 600 }}>{calculateSubjectCost(subject).toFixed(2)}€</span>
                      <button onClick={() => removeSubject(subject.id)} style={{ background: 'none', border: 'none', color: 'var(--accent-red)', opacity: 0.7 }}>
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Formulario para añadir */}
            {showAddForm && (
              <form onSubmit={handleAddSubject} className="card fade-in" style={{ border: '1px solid var(--accent-blue)', marginBottom: '1rem' }}>
                <h3 style={{ fontSize: '1rem', marginBottom: '1rem' }}>Nueva Asignatura</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  <input 
                    type="text" 
                    placeholder="Nombre (ej. Álgebra)" 
                    value={newSubject.name} 
                    onChange={e => setNewSubject({...newSubject, name: e.target.value})} 
                  />
                  <div style={{ display: 'flex', gap: '0.75rem' }}>
                    <div style={{ flex: 1 }}>
                      <label style={{ fontSize: '0.75rem' }}>Créditos</label>
                      <input 
                        type="number" 
                        min="1" max="30" 
                        value={newSubject.credits} 
                        onChange={e => setNewSubject({...newSubject, credits: Number(e.target.value)})} 
                      />
                    </div>
                    <div style={{ flex: 1 }}>
                      <label style={{ fontSize: '0.75rem' }}>Nº de vez (Matrícula)</label>
                      <select 
                        value={newSubject.times} 
                        onChange={e => setNewSubject({...newSubject, times: Number(e.target.value)})}
                      >
                        <option value={1}>1ª (Sin recargo)</option>
                        <option value={2}>2ª (Recargo x1.5)</option>
                        <option value={3}>3ª o más (Recargo x2.5)</option>
                      </select>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
                    <button type="submit" className="btn-primary" style={{ flex: 1 }}>Guardar</button>
                    <button type="button" className="btn-secondary" onClick={() => setShowAddForm(false)}>Cancelar</button>
                  </div>
                </div>
              </form>
            )}

            {subjects.length > 0 && !showAddForm && (
              <button className="btn-secondary" onClick={() => setShowAddForm(true)} style={{ width: '100%' }}>
                <Plus size={18} /> Añadir otra asignatura
              </button>
            )}
          </section>

          {/* Columna Derecha: Totales */}
          <section>
            <div className="card fade-in" style={{ position: 'sticky', top: '5rem', backgroundColor: 'var(--bg-secondary)', border: 'none' }}>
              <h2 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', paddingBottom: '0.5rem', borderBottom: '1px solid var(--border-color)' }}>Resumen Semestral</h2>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Total Asignaturas ({subjects.length})</span>
                <span>{totalSubjectCost.toFixed(2)} €</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Tasas Adicionales</span>
                <span>{globalFees.toFixed(2)} €</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', borderTop: '1px dashed var(--border-color)', paddingTop: '0.75rem' }}>
                <span style={{ fontWeight: 600, fontSize: '1.125rem' }}>Coste Total Estimado</span>
                <span style={{ fontWeight: 700, fontSize: '1.5rem', color: 'var(--primary-brand)' }}>{finalTotal.toFixed(2)} €</span>
              </div>

              {subjects.length > 0 && subjects.some(s => s.times === 1) && (
                <div style={{ padding: '0.75rem', backgroundColor: 'var(--bg-primary)', borderRadius: 'var(--radius-md)', fontSize: '0.875rem', marginBottom: '1.5rem', borderLeft: '4px solid var(--accent-yellow)' }}>
                  💡 <strong>Aviso Inteligente:</strong> Al suspender asignaturas que estás cursando por 1ª vez, su coste el próximo año subirá un <strong>50%</strong>. ¡Lleva al día el curso!
                </div>
              )}

              {subjects.length > 0 && (
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button className="btn-primary" onClick={shareResults} style={{ flex: 2 }}>
                    <Share2 size={18} /> Compartir
                  </button>
                  <button className="btn-secondary" onClick={resetCalculator} style={{ flex: 1 }}>
                    Reiniciar
                  </button>
                </div>
              )}
            </div>
            
            <div style={{ marginTop: '2rem' }}>
              <AdBanner variant="middle" />
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
