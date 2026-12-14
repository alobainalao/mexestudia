// Registro único de las fichas del banco: identificadores, títulos, búsqueda y relaciones.
import { PERSONALIDADES } from '../data/personalidades.js';
import { HECHOS } from '../data/hechos.js';
import { TRATADOS } from '../data/tratados.js';
import { OBRAS } from '../data/obras.js';
import { LUGARES } from '../data/lugares.js';
import { CULTURAS } from '../data/culturas.js';
import { PRESIDENTES } from '../data/presidentes.js';
import { PUEBLOS_MAGICOS } from '../data/pueblosMagicos.js';
import { DEPORTISTAS } from '../data/deportistas.js';
import { catLabel, deporteOf } from '../constants/catalog.js';
import { norm, slug } from './text.js';

const persById = new Map(PERSONALIDADES.map((p) => [p.id, p]));
const autorNombre = (o) => persById.get(o.autor)?.nombre || '';

// Cómo leer cada tipo de ficha.
export const KINDS = {
  personalidades: {
    list: PERSONALIDADES, id: (p) => p.id, title: (p) => p.nombre, sub: (p) => p.apodo, cat: (p) => p.cat,
    text: (p) => [p.nombre, p.apodo, p.periodo, p.frase, catLabel(p.cat)],
  },
  hechos: {
    list: HECHOS, id: (h) => h.id, title: (h) => h.evento, sub: (h) => h.fecha, cat: (h) => h.cat,
    text: (h) => [h.evento, h.fecha, h.lugar, h.sig],
  },
  tratados: {
    list: TRATADOS, id: (t) => t.id, title: (t) => t.nombre, sub: (t) => t.año, cat: (t) => t.tipo,
    text: (t) => [t.nombre, t.año, t.autor, t.contexto, t.impacto],
  },
  obras: {
    list: OBRAS, id: (o) => o.id, title: (o) => o.titulo, sub: (o) => [autorNombre(o), o.año].filter(Boolean).join(', '), cat: (o) => o.tipo,
    text: (o) => [o.titulo, o.año, o.desc, autorNombre(o)],
  },
  lugares: {
    list: LUGARES, id: (l) => l.id, title: (l) => l.nombre, sub: (l) => l.estado, cat: (l) => l.tipo,
    text: (l) => [l.nombre, l.estado, l.epoca, l.desc],
  },
  'culturas-pre': {
    list: CULTURAS, id: (c) => c.id, title: (c) => c.nombre, sub: (c) => c.apodo, cat: (c) => c.region,
    text: (c) => [c.nombre, c.apodo, c.periodo, c.estados, c.sitios, c.dioses, c.aportaciones, c.dato],
  },
  presidentes: {
    list: PRESIDENTES, id: (p) => `pres-${p.n}`, title: (p) => p.nombre, sub: (p) => p.periodo, cat: (p) => p.era,
    text: (p) => [p.nombre, p.periodo, p.partido, p.dato],
  },
  'pueblos-magicos': {
    list: PUEBLOS_MAGICOS, id: (p) => `pm-${slug(p.nombre)}`, title: (p) => p.nombre, sub: (p) => p.estado, cat: (p) => p.region,
    text: (p) => [p.nombre, p.estado, p.conocido],
  },
  deportes: {
    list: DEPORTISTAS, id: (d) => d.id, title: (d) => d.nombre, sub: (d) => catLabel(deporteOf(d.deporte)), cat: (d) => deporteOf(d.deporte),
    text: (d) => [d.nombre, d.logro, d.estado, catLabel(deporteOf(d.deporte))],
  },
};

export const isEntitySection = (section) => Boolean(KINDS[section]);

const byId = {};
for (const [section, k] of Object.entries(KINDS)) {
  byId[section] = new Map(k.list.map((item) => [k.id(item), item]));
}

export const getEntity = (section, id) => byId[section]?.get(id) || null;
export const entityId = (section, item) => KINDS[section].id(item);
export const keyOf = (section, id) => `${section}/${id}`;

// Resumen de una ficha para enlaces y listas.
export function summary(section, id) {
  const item = getEntity(section, id);
  if (!item) return null;
  const k = KINDS[section];
  return { section, id, title: k.title(item), sub: k.sub(item), cat: k.cat(item) };
}

/* ── Lugares: emparejamiento estricto de textos como "Castillo de Chapultepec, CDMX" ── */

const ALIAS = { cdmx: 'ciudad de mexico' };
const PREFIJOS = /^(zona arqueologica (de|del)|centro historico de|ciudad prehispanica de)\s+/;

// Nombres por los que se puede reconocer cada lugar.
const lugarKeys = LUGARES.map((l) => {
  const n = norm(l.nombre);
  const base = n.replace(/\s*\(.*?\)\s*/g, ' ').replace(/\s+—.*$/, '').trim();
  const keys = new Set([n, base, base.replace(PREFIJOS, '')]);
  for (const m of n.matchAll(/\(([^)]+)\)/g)) keys.add(m[1].trim());
  return { lugar: l, keys: [...keys].filter((k) => k.length >= 4) };
});

function lugarPorNombre(texto) {
  const t = ALIAS[texto] || texto;
  if (t.length < 4) return null;
  const exact = lugarKeys.find((x) => x.keys.includes(t));
  if (exact) return exact.lugar;
  // "Dolores" → "Dolores Hidalgo": prefijo de palabra completa y suficientemente largo
  if (t.length >= 6) {
    const pref = lugarKeys.find((x) => x.keys.some((k) => k.startsWith(`${t} `)));
    if (pref) return pref.lugar;
  }
  return null;
}

// Solo mira el primer fragmento (el sitio más específico) y su paréntesis.
export function findLugar(texto) {
  if (!texto) return null;
  const first = String(texto).split(/\s*(?:,|\/|–)\s*/)[0];
  const n = norm(first);
  const sinParen = n.replace(/\s*\(.*?\)\s*/g, ' ').trim();
  const dentro = [...n.matchAll(/\(([^)]+)\)/g)].map((m) => m[1].replace(/^hoy\s+/, '').trim());
  for (const cand of [sinParen, ...dentro]) {
    const l = lugarPorNombre(cand);
    if (l) return l;
  }
  return null;
}

// Pueblo Mágico → lugar del mapa (nombre igual o contenido como palabras completas).
export function findLugarDePueblo(nombre) {
  const n = norm(nombre).replace(/\s*\(.*?\)\s*/g, ' ').trim();
  const exact = lugarPorNombre(n);
  if (exact) return exact;
  if (n.length < 6) return null;
  const re = new RegExp(`(^|\\s)${n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(\\s|$)`);
  // "Bacalar" → "Laguna de Bacalar", pero no "Orizaba" → "Pico de Orizaba" (otro sitio)
  const accidente = /^(pico|volcan|nevado|cerro|rio|canon|barranca)\b/;
  return lugarKeys.find((x) => x.keys.some((k) => re.test(k) && !accidente.test(k)))?.lugar || null;
}

/* ── Búsqueda global ── */

export const SEARCH_INDEX = Object.entries(KINDS).flatMap(([section, k]) =>
  k.list.map((item) => ({
    section,
    id: k.id(item),
    title: k.title(item),
    sub: k.sub(item),
    cat: k.cat(item),
    titleN: norm(k.title(item)),
    hay: norm(k.text(item).filter(Boolean).join(' ')),
  })),
);

/* ── Relaciones entre fichas (enlaces directos y referencias inversas) ── */

function collect(groups) {
  const out = [];
  for (const [label, refs] of groups) {
    const seen = new Set();
    const links = [];
    for (const r of refs) {
      if (!r || !r.id) continue;
      const s = summary(r.section, r.id);
      if (!s) continue;
      // el banco repite algunos lugares con otro id: se muestran una sola vez
      const k = `${r.section}/${norm(s.title)}`;
      if (seen.has(k)) continue;
      seen.add(k);
      links.push(s);
    }
    if (links.length) out.push({ label, links });
  }
  return out;
}

const ref = (section, id) => ({ section, id });
const refsTo = (section, id) =>
  PERSONALIDADES.filter((p) => [...p.hechos, ...p.obras].some((r) => r.s === section && r.id === id)).map((p) => ref('personalidades', p.id));

const lugarDeHecho = new Map(HECHOS.map((h) => [h.id, findLugar(h.lugar)]));
const lugarDePueblo = new Map(PUEBLOS_MAGICOS.map((p) => [p.nombre, findLugarDePueblo(p.nombre)]));

export const lugarOfHecho = (h) => lugarDeHecho.get(h.id) || null;
export const lugarOfPueblo = (p) => lugarDePueblo.get(p.nombre) || null;

export function relationsOf(section, item) {
  switch (section) {
    case 'personalidades': {
      const own = [...item.hechos, ...item.obras].map((r) => ref(r.s, r.id));
      const pres = PRESIDENTES.find((p) => p.pid === item.id);
      return collect([
        ['Hechos', [...own.filter((r) => r.section === 'hechos'), ...HECHOS.filter((h) => h.pers.includes(item.id)).map((h) => ref('hechos', h.id))]],
        ['Documentos', [...own.filter((r) => r.section === 'tratados'), ...TRATADOS.filter((t) => t.pers.includes(item.id)).map((t) => ref('tratados', t.id))]],
        ['Obras', [...own.filter((r) => r.section === 'obras'), ...OBRAS.filter((o) => o.autor === item.id).map((o) => ref('obras', o.id))]],
        ['Lugares', own.filter((r) => r.section === 'lugares')],
        ['Presidencia', pres ? [ref('presidentes', `pres-${pres.n}`)] : []],
        ['Trayectoria deportiva', byId.deportes.has(item.id) ? [ref('deportes', item.id)] : []],
      ]);
    }
    case 'hechos': {
      const lugar = lugarOfHecho(item);
      return collect([
        ['Personajes', [...item.pers.map((id) => ref('personalidades', id)), ...refsTo('hechos', item.id)]],
        ['Documentos', item.docs.map((id) => ref('tratados', id))],
        ['Lugar', lugar ? [ref('lugares', lugar.id)] : []],
        ['Obras relacionadas', OBRAS.filter((o) => o.hecho === item.id).map((o) => ref('obras', o.id))],
      ]);
    }
    case 'tratados':
      return collect([
        ['Personajes', [...item.pers.map((id) => ref('personalidades', id)), ...refsTo('tratados', item.id)]],
        ['Hechos', HECHOS.filter((h) => h.docs.includes(item.id)).map((h) => ref('hechos', h.id))],
      ]);
    case 'obras':
      return collect([
        ['Autor', [ref('personalidades', item.autor), ...refsTo('obras', item.id)]],
        ['Hecho relacionado', [ref('hechos', item.hecho)]],
      ]);
    case 'lugares':
      return collect([
        ['Hechos ocurridos aquí', HECHOS.filter((h) => lugarOfHecho(h)?.id === item.id).map((h) => ref('hechos', h.id))],
        ['Pueblo Mágico', PUEBLOS_MAGICOS.filter((p) => lugarOfPueblo(p)?.id === item.id).map((p) => ref('pueblos-magicos', `pm-${slug(p.nombre)}`))],
        ['Personajes', refsTo('lugares', item.id)],
      ]);
    case 'culturas-pre': {
      const re = new RegExp(`\\b${norm(item.nombre).slice(0, 5)}`);
      return collect([
        ['Hechos', HECHOS.filter((h) => h.cat === item.id).map((h) => ref('hechos', h.id))],
        ['Sitios en el mapa', LUGARES.filter((l) => l.tipo === 'arqueologico' && re.test(norm(l.epoca))).map((l) => ref('lugares', l.id))],
      ]);
    }
    case 'presidentes':
      return collect([['Perfil', [ref('personalidades', item.pid)]]]);
    case 'pueblos-magicos': {
      const l = lugarOfPueblo(item);
      return collect([['En el mapa', l ? [ref('lugares', l.id)] : []]]);
    }
    case 'deportes':
      return collect([['Perfil', byId.personalidades.has(item.id) ? [ref('personalidades', item.id)] : []]]);
    default:
      return [];
  }
}
