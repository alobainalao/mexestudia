// Generador de preguntas de opción múltiple a partir del banco de fichas.
// Cada "molde" produce preguntas sin ambigüedad: se descartan apodos repetidos,
// títulos que delatan la respuesta y fechas con rangos.
import { PERSONALIDADES } from '../data/personalidades.js';
import { HECHOS } from '../data/hechos.js';
import { TRATADOS } from '../data/tratados.js';
import { OBRAS } from '../data/obras.js';
import { LUGARES } from '../data/lugares.js';
import { CULTURAS } from '../data/culturas.js';
import { PRESIDENTES } from '../data/presidentes.js';
import { PUEBLOS_MAGICOS } from '../data/pueblosMagicos.js';
import { DEPORTISTAS } from '../data/deportistas.js';
import { PREGUNTAS } from '../data/preguntas.js';
import { ERA_ORDER, ESTADOS, catLabel, deporteOf } from '../constants/catalog.js';
import { norm, singleYear, slug } from './text.js';
import { keyOf } from './entities.js';

export const shuffle = (arr) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

// Hasta n distractores distintos (sin acentos ni mayúsculas) y distintos de la respuesta.
function distractors(answer, pools, n = 3) {
  const seen = new Set([norm(answer)]);
  const out = [];
  for (const pool of pools) {
    for (const v of shuffle(pool)) {
      const k = norm(v);
      if (!v || seen.has(k)) continue;
      seen.add(k);
      out.push(v);
      if (out.length === n) return out;
    }
  }
  return out;
}

// Palabras significativas de un nombre (para detectar pistas en la pregunta).
const words = (s) => norm(s).split(/[^a-z0-9]+/).filter((w) => w.length >= 4);
const delata = (texto, respuesta) => {
  const t = norm(texto);
  return words(respuesta).some((w) => t.includes(w));
};

const ERA_TEMA = (cat) => (ERA_ORDER.includes(cat) ? 'historia' : 'cultura');
const stripQuotes = (s) => s.replace(/^["“«]|["”»]$/g, '').trim();

function build({ key, tema, tipo, stem, subject, answer, pools, explain, source }) {
  const wrong = distractors(answer, pools);
  if (wrong.length < 3) return null;
  return { key, tema, tipo, stem, subject, answer, wrong, explain, source };
}

/* ── Moldes ── */

function apodos() {
  const count = {};
  PERSONALIDADES.forEach((p) => { if (p.apodo) count[norm(p.apodo)] = (count[norm(p.apodo)] || 0) + 1; });
  return PERSONALIDADES
    .filter((p) => p.apodo && count[norm(p.apodo)] === 1 && !delata(p.apodo, p.nombre) && p.apodo.length >= 4)
    .map((p) => () => build({
      key: `apodo:${p.id}`, tema: ERA_TEMA(p.cat), tipo: 'apodo',
      stem: '¿A quién se le conoce como…?', subject: stripQuotes(p.apodo), answer: p.nombre,
      pools: [PERSONALIDADES.filter((x) => x.cat === p.cat).map((x) => x.nombre), PERSONALIDADES.map((x) => x.nombre)],
      explain: `${p.nombre} (${p.periodo}).`, source: { section: 'personalidades', id: p.id },
    }));
}

const VERBO_OBRA = { literatura: '¿Quién escribió…?', pintura: '¿Quién pintó…?', musica: '¿Quién compuso…?', arquitectura: '¿Quién proyectó…?' };

function autores() {
  const persById = new Map(PERSONALIDADES.map((p) => [p.id, p]));
  return OBRAS
    .filter((o) => VERBO_OBRA[o.tipo] && persById.has(o.autor) && !delata(o.titulo, persById.get(o.autor).nombre))
    .map((o) => () => {
      const autor = persById.get(o.autor);
      const mismosTipo = [...new Set(OBRAS.filter((x) => x.tipo === o.tipo && x.autor !== o.autor && persById.has(x.autor)).map((x) => persById.get(x.autor).nombre))];
      return build({
        key: `autor:${o.id}`, tema: 'cultura', tipo: 'autor',
        stem: VERBO_OBRA[o.tipo], subject: o.titulo, answer: autor.nombre,
        pools: [mismosTipo, PERSONALIDADES.filter((p) => p.cat === autor.cat).map((p) => p.nombre)],
        explain: o.desc, source: { section: 'obras', id: o.id },
      });
    });
}

// Años cercanos primero (±120 años) para que las opciones sean verosímiles.
function yearPools(year, all) {
  const y = Number(year);
  const near = all.filter((v) => Math.abs(Number(v) - y) <= 120 && Math.abs(Number(v) - y) >= 2);
  return [near, all];
}

function anioHechos() {
  const years = [...new Set(HECHOS.map((h) => singleYear(h.fecha)).filter(Boolean))];
  return HECHOS
    .filter((h) => singleYear(h.fecha) && !/\d{4}/.test(h.evento) && !/cada año|anual/.test(h.fecha))
    .map((h) => () => {
      const y = singleYear(h.fecha);
      return build({
        key: `anio-hecho:${h.id}`, tema: 'historia', tipo: 'anio',
        stem: '¿En qué año ocurrió…?', subject: h.evento, answer: y,
        pools: yearPools(y, years), explain: h.sig, source: { section: 'hechos', id: h.id },
      });
    });
}

const VERBO_DOC = { tratado: '¿En qué año se firmó…?', plan: '¿En qué año se proclamó…?', constitucion: '¿En qué año se promulgó…?', ley: '¿En qué año se promulgó…?' };

function anioTratados() {
  const years = [...new Set([...TRATADOS.map((t) => singleYear(t.año)), ...HECHOS.map((h) => singleYear(h.fecha))].filter(Boolean))];
  return TRATADOS
    .filter((t) => singleYear(t.año) && !/\d{4}/.test(t.nombre) && VERBO_DOC[t.tipo])
    .map((t) => () => {
      const y = singleYear(t.año);
      return build({
        key: `anio-doc:${t.id}`, tema: 'historia', tipo: 'anio',
        stem: VERBO_DOC[t.tipo], subject: t.nombre, answer: y,
        pools: yearPools(y, years), explain: t.impacto, source: { section: 'tratados', id: t.id },
      });
    });
}

// Lugares y pueblos con un solo estado reconocible, cuyo nombre no lo delata.
function enEstado(list, section, idOf, stem, tipo) {
  const seen = new Set();
  return list
    .filter((x) => {
      const k = norm(x.nombre);
      if (seen.has(k) || !ESTADOS.includes(x.estado) || delata(x.nombre, x.estado) || delata(x.estado, x.nombre)) return false;
      seen.add(k);
      return true;
    })
    .map((x) => () => build({
      key: `${tipo}:${idOf(x)}`, tema: 'geografia', tipo,
      stem, subject: x.nombre, answer: x.estado,
      pools: [ESTADOS], explain: x.desc || x.conocido, source: { section, id: idOf(x) },
    }));
}

function culturasApodo() {
  return CULTURAS
    .filter((c) => c.apodo && !delata(c.apodo, c.nombre))
    .map((c) => () => build({
      key: `cultura-apodo:${c.id}`, tema: 'historia', tipo: 'cultura',
      stem: '¿Qué cultura es conocida como…?', subject: stripQuotes(c.apodo), answer: c.nombre,
      pools: [CULTURAS.map((x) => x.nombre)], explain: c.dato, source: { section: 'culturas-pre', id: c.id },
    }));
}

// El primer sitio de cada cultura, si no aparece en la lista de otra.
function culturasSitio() {
  const sitios = (c) => c.sitios.split(/\s*,\s*/).map((s) => s.replace(/\s*\(.*?\)\s*/g, '').trim()).filter(Boolean);
  return CULTURAS
    .map((c) => {
      const sitio = sitios(c)[0];
      if (!sitio || delata(sitio, c.nombre)) return null;
      const enOtra = CULTURAS.some((o) => o.id !== c.id && norm(o.sitios).includes(norm(sitio)));
      if (enOtra) return null;
      return () => build({
        key: `cultura-sitio:${c.id}`, tema: 'historia', tipo: 'cultura',
        stem: '¿A qué cultura pertenece el sitio…?', subject: sitio, answer: c.nombre,
        pools: [CULTURAS.map((x) => x.nombre)], explain: `${c.nombre}: ${c.sitios}.`, source: { section: 'culturas-pre', id: c.id },
      });
    })
    .filter(Boolean);
}

function presidentes() {
  return PRESIDENTES
    .filter((p) => /^\d{4}–(\d{4}|presente)$/.test(p.periodo))
    .map((p) => () => {
      const actual = p.periodo.endsWith('presente');
      return build({
        key: `presidente:${p.n}`, tema: 'historia', tipo: 'presidente',
        stem: actual ? '¿Quién ocupa la presidencia de México desde…?' : '¿Quién gobernó México en el periodo…?',
        subject: actual ? p.periodo.slice(0, 4) : p.periodo, answer: p.nombre,
        pools: [PRESIDENTES.filter((x) => x.era === p.era).map((x) => x.nombre), PRESIDENTES.map((x) => x.nombre)],
        explain: p.dato, source: { section: 'presidentes', id: `pres-${p.n}` },
      });
    });
}

function deportes() {
  const labels = [...new Set(DEPORTISTAS.map((d) => deporteOf(d.deporte)).filter((d) => d !== 'otro'))].map(catLabel);
  return DEPORTISTAS
    .filter((d) => d.deporte !== 'otro')
    .map((d) => () => build({
      key: `deporte:${d.id}`, tema: 'cultura', tipo: 'deporte',
      stem: '¿En qué deporte destacó…?', subject: d.nombre, answer: catLabel(deporteOf(d.deporte)),
      pools: [labels], explain: d.logro, source: { section: 'deportes', id: d.id },
    }));
}

function curadas() {
  return PREGUNTAS.map((q) => () => ({
    key: `guia:${q.id}`, tema: q.tema, tipo: 'guia',
    stem: q.stem, subject: null, answer: q.options[0], wrong: q.options.slice(1),
    explain: q.explain, source: { section: q.section, id: null, ancla: q.ancla },
  }));
}

// Peso relativo de cada tipo al armar un simulacro (más peso = aparece más).
const PESO = { apodo: 3, autor: 3, anio: 3, guia: 2, lugar: 3, pueblo: 1, cultura: 2, presidente: 2, deporte: 1 };

let MOLDES = null;
function moldes() {
  if (!MOLDES) {
    MOLDES = [
      ...apodos(), ...autores(), ...anioHechos(), ...anioTratados(),
      ...enEstado(LUGARES, 'lugares', (l) => l.id, '¿En qué estado se encuentra…?', 'lugar'),
      ...enEstado(PUEBLOS_MAGICOS, 'pueblos-magicos', (p) => `pm-${slug(p.nombre)}`, '¿En qué estado está el Pueblo Mágico…?', 'pueblo'),
      ...culturasApodo(), ...culturasSitio(), ...presidentes(), ...deportes(), ...curadas(),
    ].map((make) => {
      const q = make();
      return q ? { make, key: q.key, tema: q.tema, tipo: q.tipo, source: q.source } : null;
    }).filter(Boolean);
  }
  return MOLDES;
}

export const sourceKey = (src) => (src.id ? keyOf(src.section, src.id) : `guia/${src.section}/${src.ancla}`);

// Arma la pregunta final con las opciones barajadas.
function finalize(m) {
  const q = m.make();
  const options = shuffle([q.answer, ...q.wrong]);
  return { ...q, options, correct: options.indexOf(q.answer) };
}

export function poolSize({ temas, fuentes } = {}) {
  return moldes().filter((m) => (!temas || temas.includes(m.tema)) && (!fuentes || fuentes.has(sourceKey(m.source)))).length;
}

// Reparto aproximado del examen por tema (se normaliza con los temas elegidos).
const CUOTA = { historia: 4, cultura: 3, geografia: 2, civismo: 2 };

// Turnos de tema para n preguntas: proporcionales a la cuota, en orden aleatorio.
function turnos(temas, n) {
  const total = temas.reduce((s, t) => s + CUOTA[t], 0);
  const exactas = temas.map((t) => ({ t, x: (CUOTA[t] / total) * n }));
  const out = exactas.flatMap(({ t, x }) => Array(Math.floor(x)).fill(t));
  exactas.sort((a, b) => (b.x % 1) - (a.x % 1)).slice(0, n - out.length).forEach(({ t }) => out.push(t));
  return shuffle(out);
}

// Elige n preguntas repartidas entre los temas, variando el tipo y sin repetir ficha.
export function generarExamen({ n = 10, temas = ['historia', 'cultura', 'geografia', 'civismo'], fuentes = null } = {}) {
  const pool = moldes().filter((m) => temas.includes(m.tema) && (!fuentes || fuentes.has(sourceKey(m.source))));
  const porTema = {};
  pool.forEach((m) => (porTema[m.tema] ||= []).push(m));
  const presentes = temas.filter((t) => porTema[t]);
  if (!presentes.length) return [];
  // Una ficha no se pregunta dos veces; las de la guía se distinguen por pregunta.
  const dedupe = (m) => (m.tipo === 'guia' ? m.key : sourceKey(m.source));
  const usados = new Set();
  const libres = (t) => porTema[t].filter((m) => !usados.has(dedupe(m)));
  const out = [];
  for (const turno of turnos(presentes, n)) {
    // si el tema del turno se agotó, se toma el que tenga más preguntas libres
    const tema = libres(turno).length ? turno : presentes.sort((a, b) => libres(b).length - libres(a).length)[0];
    const disponibles = libres(tema);
    if (!disponibles.length) break;
    // sorteo ponderado por tipo
    const tipos = [...new Set(disponibles.map((m) => m.tipo))];
    const total = tipos.reduce((sum, t) => sum + (PESO[t] || 1), 0);
    let r = Math.random() * total;
    const tipo = tipos.find((t) => (r -= PESO[t] || 1) < 0) || tipos[0];
    const m = pick(disponibles.filter((x) => x.tipo === tipo));
    usados.add(dedupe(m));
    out.push(finalize(m));
  }
  return out;
}

export const preguntaAlAzar = () => generarExamen({ n: 1 })[0];
