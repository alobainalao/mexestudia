// Utilidades de texto compartidas (búsqueda sin acentos, años, slugs).

export const norm = (s = '') =>
  String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();

export const slug = (s) => norm(s).replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

// Año ordenable a partir de fechas como "13 Ago 1521", "c.1500–400 a.C.", "~900 d.C.".
// Devuelve null si no hay ningún número (p. ej. "Julio (cada año)").
export function sortYear(fecha) {
  // Primero un año de 4 cifras ("1 Ene 1994" → 1994); si no hay, el primer número ("500 a.C.").
  const m = String(fecha).match(/\d{4}/) || String(fecha).match(/\d{1,4}/);
  if (!m) return null;
  const n = Number(m[0]);
  return /a\.\s?C/.test(fecha) ? -n : n;
}

// Año único de 4 cifras ("1521", "13 Ago 1521", "5 Feb 1917"); null si hay rangos o varios años.
export function singleYear(s) {
  const all = String(s).match(/\d{4}/g);
  if (!all || all.length !== 1) return null;
  if (/[–-]\s*\d|\d\s*[–-]/.test(s)) return null;
  return all[0];
}

// Coincide si todos los términos de la consulta aparecen en el texto ya normalizado.
// "artículo 27" debe encontrar "Art. 27"
const SINONIMOS = { articulo: 'art', articulos: 'art', 'art.': 'art' };

export const searchTerms = (query) => norm(query).split(/\s+/).filter(Boolean).map((t) => SINONIMOS[t] || t);

export function matchesAll(hay, query) {
  return searchTerms(query).every((t) => hay.includes(t));
}

export const plural = (n, uno, varios) => `${n} ${n === 1 ? uno : varios}`;
