import { useNav } from '../context/NavContext.jsx';
import RawHtml from '../components/RawHtml.jsx';
import { INICIO_TIMELINE } from '../data/staticHtml.js';
import { PERSONALIDADES } from '../data/personalidades.js';
import { HECHOS } from '../data/hechos.js';
import { TRATADOS } from '../data/tratados.js';
import { OBRAS } from '../data/obras.js';
import { LUGARES } from '../data/lugares.js';

const CARDS = [
  { section: 'personalidades', color: '#27ae60', ico: '👤', label: 'Personalidades', count: () => PERSONALIDADES.length },
  { section: 'hechos', color: '#e74c3c', ico: '📅', label: 'Hechos Históricos', count: () => HECHOS.length },
  { section: 'tratados', color: '#2980b9', ico: '📜', label: 'Tratados y Docs', count: () => TRATADOS.length },
  { section: 'obras', color: '#e67e22', ico: '🎨', label: 'Obras', count: () => OBRAS.length },
  { section: 'lugares', color: '#8e44ad', ico: '📍', label: 'Lugares', count: () => LUGARES.length },
  { section: 'civismo', color: '#16a085', ico: '⚖️', label: 'Civismo', count: () => '∞' },
];

export default function Inicio() {
  const { navigate } = useNav();
  return (
    <div id="sec-inicio" className="section active">
      <div className="sec-title">Panel de Estudio</div>
      <div className="sec-sub">Preparación completa para el Examen de Historia y Cultura de México — SRE 2026</div>

      <div className="tip-box">
        <h3>📋 Estructura del Examen</h3>
        <p>El examen consta de <strong>10 preguntas</strong> de opción múltiple. Se requieren <strong>mínimo 8 respuestas correctas</strong> para aprobar, con un límite de <strong>10 minutos</strong>. Las preguntas abarcan historia, geografía, cultura, civismo y gastronomía de México.</p>
        <div className="tags"><span className="tag">10 preguntas</span><span className="tag">8/10 mínimo</span><span className="tag">10 minutos</span><span className="tag">Opción múltiple</span><span className="tag">SRE</span></div>
      </div>

      <div className="exam-info">
        <div className="exam-card"><div className="label">Costo 2026</div><div className="val">$9,500</div><div className="desc">Pesos mexicanos (derecho federal)</div></div>
        <div className="exam-card"><div className="label">Preguntas</div><div className="val">10</div><div className="desc">De opción múltiple, 4 respuestas</div></div>
        <div className="exam-card"><div className="label">Mínimo</div><div className="val">8/10</div><div className="desc">Para aprobar el examen</div></div>
        <div className="exam-card"><div className="label">Tiempo</div><div className="val">10 min</div><div className="desc">Para completar el examen</div></div>
      </div>

      <div className="dash-grid">
        {CARDS.map((c) => (
          <div key={c.section} className="dash-card" style={{ borderColor: c.color }} onClick={() => navigate(c.section)}>
            <div className="ico">{c.ico}</div>
            <h3>{c.label}</h3>
            <div className="num">{c.count()}</div>
          </div>
        ))}
      </div>

      <RawHtml html={INICIO_TIMELINE} />
    </div>
  );
}
