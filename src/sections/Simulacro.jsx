import { useCallback, useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, CircleCheck, CircleX, Clock, RotateCcw, Timer } from 'lucide-react';
import { SECTIONS, TEMAS } from '../constants/catalog.js';
import { useNav, hrefFor } from '../context/NavContext.jsx';
import { useStudy } from '../context/StudyContext.jsx';
import { generarExamen, poolSize, sourceKey } from '../lib/quiz.js';
import { plural } from '../lib/text.js';

const N = 10;
const LIMITE = 10 * 60; // segundos
const LETRAS = ['A', 'B', 'C', 'D'];
const mmss = (s) => `${Math.floor(s / 60)}:${String(Math.max(0, s) % 60).padStart(2, '0')}`;

// Enlace a la ficha o guía de donde sale una pregunta. Las fichas se abren de
// vistazo para no perder el simulacro.
function FuenteLink({ q }) {
  const { setPeek } = useNav();
  if (q.source.id) {
    return (
      <button type="button" className="btn btn-ghost" onClick={() => setPeek({ section: q.source.section, id: q.source.id })}>
        <BookOpen size={15} aria-hidden="true" /> Ver ficha
      </button>
    );
  }
  return (
    <a className="btn btn-ghost" href={hrefFor(q.source.section, null, { a: q.source.ancla })}>
      <BookOpen size={15} aria-hidden="true" /> Leer en {SECTIONS[q.source.section].title}
    </a>
  );
}

function Setup({ config, setConfig, onStart, repasoKeys }) {
  const fuentes = config.soloRepaso ? repasoKeys : null;
  const disponibles = poolSize({ temas: config.temas, fuentes });
  const toggleTema = (t) => setConfig((c) => {
    const temas = c.temas.includes(t) ? c.temas.filter((x) => x !== t) : [...c.temas, t];
    return { ...c, temas: temas.length ? temas : c.temas };
  });

  return (
    <div className="sim-setup">
      <header className="sec-head">
        <div className="sec-head-text">
          <h1>Simulacro de examen</h1>
          <p>Diez preguntas al azar del banco de estudio, con el mismo formato del examen de la SRE.</p>
        </div>
      </header>

      <fieldset className="setup-block">
        <legend>Modo</legend>
        <div className="modos">
          {[
            { v: 'examen', t: 'Examen', d: '10 minutos. Ves tus resultados al terminar.', I: Timer },
            { v: 'practica', t: 'Práctica', d: 'Sin reloj. Sabes al momento si acertaste y por qué.', I: BookOpen },
          ].map(({ v, t, d, I }) => (
            <label key={v} className="modo" data-on={config.modo === v}>
              <input type="radio" name="modo" value={v} checked={config.modo === v} onChange={() => setConfig((c) => ({ ...c, modo: v }))} />
              <I size={20} aria-hidden="true" />
              <span><strong>{t}</strong><span>{d}</span></span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="setup-block">
        <legend>Temas</legend>
        <div className="chips">
          {TEMAS.map((t) => (
            <button key={t.value} type="button" className="chip" aria-pressed={config.temas.includes(t.value)} onClick={() => toggleTema(t.value)}>
              {t.label} <span className="chip-n">{poolSize({ temas: [t.value], fuentes })}</span>
            </button>
          ))}
        </div>
        {repasoKeys.size > 0 && (
          <label className="check">
            <input type="checkbox" checked={config.soloRepaso} onChange={(e) => setConfig((c) => ({ ...c, soloRepaso: e.target.checked }))} />
            Solo preguntas de mi repaso
          </label>
        )}
      </fieldset>

      <div className="setup-go">
        <button type="button" className="btn btn-primary btn-lg" disabled={disponibles === 0} onClick={onStart}>
          Empezar {config.modo === 'examen' ? 'examen' : 'práctica'} <ArrowRight size={18} aria-hidden="true" />
        </button>
        <p className="muted">
          {disponibles === 0
            ? 'No hay preguntas con estas opciones. Elige otro tema o desmarca «Solo preguntas de mi repaso».'
            : disponibles < N
              ? `Con estas opciones solo hay ${plural(disponibles, 'pregunta', 'preguntas')}.`
              : `${disponibles} preguntas posibles con estas opciones.`}
        </p>
      </div>
    </div>
  );
}

function Pregunta({ q, i, total, elegida, onElegir, revelar }) {
  return (
    <div className="q-card">
      <p className="q-count">Pregunta {i + 1} de {total}</p>
      <h2 className="q-stem" id="q-stem">{q.stem}</h2>
      {q.subject && <p className="q-subject">{q.subject}</p>}
      <ul className="options" role="radiogroup" aria-labelledby="q-stem">
        {q.options.map((o, k) => {
          const state = revelar ? (k === q.correct ? 'correct' : k === elegida ? 'wrong' : 'idle') : k === elegida ? 'selected' : 'idle';
          return (
            <li key={o}>
              <button
                type="button"
                role="radio"
                aria-checked={k === elegida}
                className="option"
                data-state={state}
                disabled={revelar}
                onClick={() => onElegir(k)}
              >
                <span className="option-key" aria-hidden="true">{LETRAS[k]}</span>
                <span className="option-text">{o}</span>
                {revelar && k === q.correct && <CircleCheck size={18} className="option-icon" aria-label="Respuesta correcta" />}
                {revelar && k === elegida && k !== q.correct && <CircleX size={18} className="option-icon" aria-label="Tu respuesta" />}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function Resultados({ preguntas, respuestas, segundos, modo, onOtra, onConfig }) {
  const aciertos = preguntas.filter((q, i) => respuestas[i] === q.correct).length;
  const aprobado = aciertos >= 8;
  return (
    <div className="sim-done">
      <header className={`result ${aprobado ? 'is-pass' : 'is-fail'}`}>
        <p className="result-score"><strong>{aciertos}</strong> de {preguntas.length}</p>
        <div>
          <h1>{aprobado ? <><CircleCheck size={22} aria-hidden="true" /> Aprobado</> : <><CircleX size={22} aria-hidden="true" /> Aún no: necesitas 8 aciertos</>}</h1>
          <p>
            {modo === 'examen' ? <>Tiempo usado: {mmss(segundos)} de 10:00. </> : null}
            {aprobado
              ? 'Repasa las que fallaste y vuelve a intentarlo para afianzar.'
              : 'Las preguntas que fallaste quedaron guardadas en tu repaso.'}
          </p>
          <div className="result-actions">
            <button type="button" className="btn btn-primary" onClick={onOtra}><RotateCcw size={16} aria-hidden="true" /> Otro simulacro</button>
            <button type="button" className="btn btn-quiet" onClick={onConfig}>Cambiar opciones</button>
            <a className="btn btn-quiet" href={hrefFor('repaso')}>Ir a mi repaso</a>
          </div>
        </div>
      </header>

      <h2 className="review-title">Revisión</h2>
      <ol className="review">
        {preguntas.map((q, i) => {
          const r = respuestas[i];
          const ok = r === q.correct;
          return (
            <li key={q.key} data-ok={ok}>
              <div className="review-mark">{ok ? <CircleCheck size={18} aria-label="Correcta" /> : <CircleX size={18} aria-label="Incorrecta" />}</div>
              <div className="review-body">
                <p className="review-q">{q.stem} {q.subject && <strong>{q.subject}</strong>}</p>
                {!ok && <p className="review-yours">Tu respuesta: {r == null ? 'sin responder' : q.options[r]}</p>}
                <p className="review-answer">Respuesta: <strong>{q.answer}</strong></p>
                {q.explain && <p className="review-explain">{q.explain}</p>}
                <FuenteLink q={q} />
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export default function Simulacro() {
  const { params } = useNav();
  const { marcados, fallos, registrarSimulacro } = useStudy();
  const repasoKeys = useMemo(() => new Set([...marcados, ...Object.keys(fallos)]), [marcados, fallos]);

  const [config, setConfig] = useState(() => ({
    modo: params.modo === 'practica' ? 'practica' : 'examen',
    temas: params.tema && TEMAS.some((t) => t.value === params.tema) ? [params.tema] : TEMAS.map((t) => t.value),
    soloRepaso: params.fuente === 'repaso',
  }));
  const [fase, setFase] = useState('setup');
  const [preguntas, setPreguntas] = useState([]);
  const [respuestas, setRespuestas] = useState([]);
  const [i, setI] = useState(0);
  const [revelada, setRevelada] = useState(false);
  const [inicio, setInicio] = useState(0);
  const [ahora, setAhora] = useState(Date.now());
  const [segundos, setSegundos] = useState(0);
  const [aviso, setAviso] = useState(false);

  const start = () => {
    const qs = generarExamen({ n: N, temas: config.temas, fuentes: config.soloRepaso ? repasoKeys : null });
    setPreguntas(qs);
    setRespuestas(Array(qs.length).fill(null));
    setI(0);
    setRevelada(false);
    setAviso(false);
    setInicio(Date.now());
    setAhora(Date.now());
    setFase('run');
    window.scrollTo(0, 0);
  };

  const terminar = useCallback((resps = respuestas) => {
    const secs = Math.min(LIMITE, Math.round((Date.now() - inicio) / 1000));
    setSegundos(secs);
    registrarSimulacro({
      aciertos: preguntas.filter((q, k) => resps[k] === q.correct).length,
      total: preguntas.length,
      modo: config.modo,
      segundos: secs,
      respuestas: preguntas.map((q, k) => ({ key: sourceKey(q.source), ok: resps[k] === q.correct })),
    });
    setFase('done');
    window.scrollTo(0, 0);
  }, [respuestas, inicio, preguntas, config.modo, registrarSimulacro]);

  const restante = LIMITE - Math.floor((ahora - inicio) / 1000);

  // Reloj del modo examen
  useEffect(() => {
    if (fase !== 'run' || config.modo !== 'examen') return;
    const t = setInterval(() => setAhora(Date.now()), 500);
    return () => clearInterval(t);
  }, [fase, config.modo]);
  useEffect(() => {
    if (fase === 'run' && config.modo === 'examen' && restante <= 0) terminar();
  }, [restante, fase, config.modo, terminar]);

  // Avisar antes de cerrar la pestaña con un simulacro en curso
  useEffect(() => {
    if (fase !== 'run') return;
    const h = (e) => { e.preventDefault(); e.returnValue = ''; };
    window.addEventListener('beforeunload', h);
    return () => window.removeEventListener('beforeunload', h);
  }, [fase]);

  const q = preguntas[i];
  const ultima = i === preguntas.length - 1;
  const elegida = respuestas[i];
  const sinResponder = respuestas.filter((r) => r == null).length;

  const elegir = (k) => {
    if (config.modo === 'practica' && revelada) return;
    const next = [...respuestas];
    next[i] = k;
    setRespuestas(next);
    if (config.modo === 'practica') setRevelada(true);
  };

  const siguiente = () => {
    if (ultima) {
      if (config.modo === 'examen' && sinResponder > 0 && !aviso) { setAviso(true); return; }
      terminar();
      return;
    }
    setI(i + 1);
    setRevelada(false);
    setAviso(false);
  };

  // Teclado: 1–4 o A–D para responder, Enter para avanzar
  useEffect(() => {
    if (fase !== 'run') return;
    const onKey = (e) => {
      if (e.target.closest('input, textarea, [role="dialog"]') || e.metaKey || e.ctrlKey || e.altKey) return;
      const k = '1234'.indexOf(e.key) >= 0 ? '1234'.indexOf(e.key) : 'abcd'.indexOf(e.key.toLowerCase());
      if (k >= 0 && e.key.length === 1) { e.preventDefault(); elegir(k); }
      else if (e.key === 'Enter' && (config.modo === 'examen' ? elegida != null : revelada) && !e.target.closest('button, a')) { e.preventDefault(); siguiente(); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  if (fase === 'setup') {
    return (
      <div id="sec-simulacro" className="section">
        <Setup config={config} setConfig={setConfig} onStart={start} repasoKeys={repasoKeys} />
      </div>
    );
  }

  if (fase === 'done') {
    return (
      <div id="sec-simulacro" className="section">
        <Resultados preguntas={preguntas} respuestas={respuestas} segundos={segundos} modo={config.modo} onOtra={start} onConfig={() => setFase('setup')} />
      </div>
    );
  }

  const urgente = config.modo === 'examen' && restante <= 60;
  return (
    <div id="sec-simulacro" className="section sim-run">
      <div className="sim-bar">
        <ol className="sim-dots" aria-label="Preguntas">
          {preguntas.map((p, k) => (
            <li key={p.key}>
              <button
                type="button"
                aria-label={`Pregunta ${k + 1}${respuestas[k] != null ? ', respondida' : ''}`}
                aria-current={k === i ? 'step' : undefined}
                data-done={respuestas[k] != null}
                data-ok={config.modo === 'practica' && respuestas[k] != null ? respuestas[k] === p.correct : undefined}
                disabled={config.modo === 'practica'}
                onClick={() => { setI(k); setAviso(false); }}
              />
            </li>
          ))}
        </ol>
        {config.modo === 'examen' ? (
          <p className="sim-clock" data-urgent={urgente} role="timer" aria-label={`Tiempo restante ${mmss(restante)}`}>
            <Clock size={16} aria-hidden="true" /> {mmss(restante)}
          </p>
        ) : <p className="sim-clock">Práctica</p>}
      </div>

      <Pregunta q={q} i={i} total={preguntas.length} elegida={elegida} onElegir={elegir} revelar={config.modo === 'practica' && revelada} />

      {config.modo === 'practica' && revelada && (
        <div className={`feedback ${elegida === q.correct ? 'is-pass' : 'is-fail'}`} role="status">
          <p className="feedback-title">
            {elegida === q.correct ? <><CircleCheck size={18} aria-hidden="true" /> Correcto</> : <><CircleX size={18} aria-hidden="true" /> La respuesta es: {q.answer}</>}
          </p>
          {q.explain && <p>{q.explain}</p>}
          {q.source.id && <FuenteLink q={q} />}
        </div>
      )}

      <div className="sim-nav">
        {config.modo === 'examen' && i > 0 && (
          <button type="button" className="btn btn-quiet" onClick={() => { setI(i - 1); setAviso(false); }}>
            <ArrowLeft size={16} aria-hidden="true" /> Anterior
          </button>
        )}
        <span className="sim-nav-hint muted">Responde con 1–4 o A–D</span>
        {aviso && <p className="sim-aviso" role="alert">Te faltan {plural(sinResponder, 'pregunta', 'preguntas')} sin responder.</p>}
        <button
          type="button"
          className="btn btn-primary"
          disabled={config.modo === 'practica' && !revelada}
          onClick={siguiente}
        >
          {ultima ? (aviso ? 'Terminar de todos modos' : 'Terminar') : 'Siguiente'} <ArrowRight size={16} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
