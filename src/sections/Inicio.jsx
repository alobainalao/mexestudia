import { useMemo, useState } from 'react';
import { ArrowRight, Bookmark, RotateCcw, Timer } from 'lucide-react';
import { NAV_GROUPS, SECTIONS, catColor, eraOf } from '../constants/catalog.js';
import { hrefFor } from '../context/NavContext.jsx';
import { useStudy } from '../context/StudyContext.jsx';
import { ERAS } from '../data/eras.js';
import { KINDS, summary } from '../lib/entities.js';
import { preguntaAlAzar } from '../lib/quiz.js';
import { plural } from '../lib/text.js';
import InternalLink from '../components/InternalLink.jsx';

const fecha = (ts) => new Date(ts).toLocaleDateString('es-MX', { day: 'numeric', month: 'short' });

function Progreso() {
  const { historial, pendientes } = useStudy();
  const ultimos = historial.slice(0, 10).reverse();
  const aprobados = historial.filter((h) => h.aciertos / h.total >= 0.8).length;
  const mejor = historial.reduce((m, h) => Math.max(m, h.aciertos), 0);

  return (
    <section className="panel progreso" aria-labelledby="prog-title">
      <h2 id="prog-title">Tu progreso</h2>
      {historial.length === 0 ? (
        <p className="muted">Aquí verás tus resultados. Haz un primer simulacro para saber desde dónde empiezas.</p>
      ) : (
        <>
          <figure className="spark" aria-label={`Últimos ${ultimos.length} simulacros`}>
            <div className="spark-plot">
              <span className="spark-line" style={{ bottom: '80%' }}><span>8 para aprobar</span></span>
              {ultimos.map((h) => {
                const pct = Math.round((h.aciertos / h.total) * 100);
                const ok = pct >= 80;
                return (
                  <span key={h.fecha} className="spark-bar" data-ok={ok} style={{ height: `${Math.max(pct, 4)}%` }} title={`${fecha(h.fecha)}: ${h.aciertos} de ${h.total}${ok ? ', aprobado' : ''}`}>
                    <span className="sr-only">{fecha(h.fecha)}: {h.aciertos} de {h.total}</span>
                  </span>
                );
              })}
            </div>
            <figcaption>Aciertos en tus últimos {plural(ultimos.length, 'simulacro', 'simulacros')}</figcaption>
          </figure>
          <dl className="prog-stats">
            <div><dt>Mejor resultado</dt><dd>{mejor} de 10</dd></div>
            <div><dt>Aprobados</dt><dd>{aprobados} de {historial.length}</dd></div>
          </dl>
        </>
      )}
      <a className="prog-repaso" href={hrefFor('repaso')}>
        <Bookmark size={16} aria-hidden="true" />
        {pendientes ? <span>{plural(pendientes, 'ficha', 'fichas')} en tu repaso</span> : <span>Tu repaso está vacío</span>}
        <ArrowRight size={16} aria-hidden="true" />
      </a>
    </section>
  );
}

function Epocas() {
  const [sel, setSel] = useState('independencia');
  const conteo = useMemo(() => {
    const c = {};
    KINDS.hechos.list.forEach((h) => { const e = eraOf(h.cat); c[`h:${e}`] = (c[`h:${e}`] || 0) + 1; });
    KINDS.personalidades.list.forEach((p) => { c[`p:${p.cat}`] = (c[`p:${p.cat}`] || 0) + 1; });
    return c;
  }, []);
  const era = ERAS.find((e) => e.cat === sel);

  return (
    <section className="epocas" aria-labelledby="epocas-title">
      <h2 id="epocas-title">Las épocas de la historia de México</h2>
      <p className="muted">El examen recorre estas siete etapas. Elige una para ver a sus protagonistas.</p>
      <ol className="ribbon" role="tablist" aria-label="Épocas">
        {ERAS.map((e) => (
          <li key={e.cat} role="presentation" style={{ '--c': catColor(e.cat) }}>
            <button
              type="button"
              role="tab"
              id={`era-${e.cat}`}
              aria-selected={sel === e.cat}
              aria-controls="era-panel"
              onClick={() => setSel(e.cat)}
            >
              <span className="ribbon-name">{e.nombre}</span>
              <span className="ribbon-period">{e.periodo}</span>
            </button>
          </li>
        ))}
      </ol>
      <div id="era-panel" className="era-panel" role="tabpanel" aria-labelledby={`era-${sel}`} style={{ '--c': catColor(sel) }}>
        <div className="era-main">
          <h3>{era.nombre} <span>{era.periodo}</span></h3>
          <p>{era.eventos}</p>
          <p className="era-people">
            {era.personajes.map((id) => summary('personalidades', id)).filter(Boolean).map((p) => (
              <InternalLink key={p.id} section="personalidades" id={p.id} className="person">{p.title}</InternalLink>
            ))}
          </p>
        </div>
        <div className="era-links">
          {conteo[`h:${sel}`] > 0 && (
            <a href={hrefFor('hechos', null, { f: sel })}>{plural(conteo[`h:${sel}`], 'hecho', 'hechos')} de esta época <ArrowRight size={15} aria-hidden="true" /></a>
          )}
          {conteo[`p:${sel}`] > 0 && (
            <a href={hrefFor('personalidades', null, { f: sel })}>{plural(conteo[`p:${sel}`], 'personaje', 'personajes')} <ArrowRight size={15} aria-hidden="true" /></a>
          )}
        </div>
      </div>
    </section>
  );
}

function PreguntaRapida() {
  const [q, setQ] = useState(() => preguntaAlAzar());
  const [elegida, setElegida] = useState(null);
  if (!q) return null;
  const nueva = () => { setQ(preguntaAlAzar()); setElegida(null); };
  const respondida = elegida !== null;
  return (
    <section className="panel quick" aria-labelledby="quick-title">
      <div className="quick-head">
        <h2 id="quick-title">Pregunta rápida</h2>
        <button type="button" className="btn btn-ghost" onClick={nueva}><RotateCcw size={15} aria-hidden="true" /> Otra</button>
      </div>
      <p className="q-stem">{q.stem}</p>
      {q.subject && <p className="q-subject q-subject-sm">{q.subject}</p>}
      <ul className="options options-sm">
        {q.options.map((o, i) => (
          <li key={o}>
            <button
              type="button"
              className="option"
              disabled={respondida}
              data-state={respondida ? (i === q.correct ? 'correct' : i === elegida ? 'wrong' : 'idle') : 'idle'}
              onClick={() => setElegida(i)}
            >
              {o}
            </button>
          </li>
        ))}
      </ul>
      {respondida && (
        <p className="quick-explain" role="status">
          <strong>{elegida === q.correct ? 'Correcto.' : `Era: ${q.answer}.`}</strong> {q.explain}
        </p>
      )}
    </section>
  );
}

const TEMAS_GRUPOS = NAV_GROUPS.filter((g) => g.group !== 'Practicar');

export default function Inicio() {
  return (
    <div id="sec-inicio" className="section inicio">
      <header className="hero">
        <div className="hero-text">
          <h1>Prepárate para el examen de naturalización</h1>
          <p className="hero-lead">
            La SRE te hará <strong>10 preguntas</strong> de opción múltiple sobre historia, geografía, cultura y civismo de México.
            Necesitas <strong>8 aciertos</strong> y tienes <strong>10 minutos</strong>.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary btn-lg" href={hrefFor('simulacro')}><Timer size={18} aria-hidden="true" /> Hacer un simulacro</a>
            <a className="btn btn-quiet btn-lg" href={hrefFor('simulacro', null, { modo: 'practica' })}>Practicar sin reloj</a>
          </div>
          <dl className="exam-facts">
            <div><dt>Preguntas</dt><dd>10, con 4 opciones</dd></div>
            <div><dt>Para aprobar</dt><dd>8 aciertos</dd></div>
            <div><dt>Tiempo</dt><dd>10 minutos</dd></div>
            <div><dt>Costo 2026</dt><dd>$9,500 MXN</dd></div>
          </dl>
        </div>
        <Progreso />
      </header>

      <Epocas />

      <div className="inicio-grid">
        <section className="temas" aria-labelledby="temas-title">
          <h2 id="temas-title">Qué estudiar</h2>
          <div className="temas-cols">
            {TEMAS_GRUPOS.map((g) => (
              <div key={g.group}>
                <h3>{g.group}</h3>
                <ul>
                  {g.items.map((s) => {
                    const { icon: Icon, title } = SECTIONS[s];
                    const n = KINDS[s]?.list.length;
                    return (
                      <li key={s}>
                        <a href={hrefFor(s)}>
                          <Icon size={18} aria-hidden="true" />
                          <span>{title}</span>
                          {n ? <span className="temas-n">{n}</span> : <span className="temas-n">guía</span>}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </section>
        <PreguntaRapida />
      </div>
    </div>
  );
}
