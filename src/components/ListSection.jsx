import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { SECTIONS, catColor } from '../constants/catalog.js';
import { useNav, hrefFor } from '../context/NavContext.jsx';
import { useHighlight } from '../hooks/useHighlight.js';
import { KINDS } from '../lib/entities.js';
import { matchesAll, norm } from '../lib/text.js';
import FilterChips from './FilterChips.jsx';
import SectionHeader from './SectionHeader.jsx';

// Opciones de filtro en el orden pedido; lo que exista en los datos y no esté en
// el orden se agrega al final (así ninguna ficha queda fuera de los filtros).
function buildOptions(items, filterOf, order = []) {
  const counts = new Map();
  items.forEach((it) => {
    const v = filterOf(it);
    if (v) counts.set(v, (counts.get(v) || 0) + 1);
  });
  const out = [];
  const used = new Set();
  order.forEach((v) => {
    if (v === '|') {
      if (out.length && out[out.length - 1] !== '|') out.push('|');
    } else if (counts.has(v)) {
      out.push({ value: v, count: counts.get(v) });
      used.add(v);
    }
  });
  const rest = [...counts.entries()].filter(([v]) => !used.has(v)).sort((a, b) => b[1] - a[1]);
  if (rest.length && out.length && out[out.length - 1] !== '|') out.push('|');
  rest.forEach(([value, count]) => out.push({ value, count }));
  if (out[out.length - 1] === '|') out.pop();
  return out;
}

/**
 * Sección de lista con buscador local, filtros con conteo y filas que abren la ficha.
 * row(item) → { meta, title, sub, body, aside, cat }
 */
export default function ListSection({
  section, items, filterOf, filterOrder, filterLabel, allLabel, row,
  extraFilter, extraControls, before, after, layout = 'rows', onFilterChange,
}) {
  const { id: activeId, params, closeFicha, setSearchOpen } = useNav();
  const keepParams = Object.keys(params).length ? params : null;
  const kind = KINDS[section];
  const meta = SECTIONS[section];
  const [q, setQ] = useState('');
  const [f, setF] = useState(params.f || 'all');
  useHighlight(section);

  const hay = useMemo(() => new Map(items.map((it) => [it, norm(kind.text(it).filter(Boolean).join(' '))])), [items, kind]);
  const options = useMemo(() => (filterOf ? buildOptions(items, filterOf, filterOrder) : []), [items, filterOf, filterOrder]);

  const setFilter = (v) => {
    setF(v);
    onFilterChange?.(v);
  };

  const list = items.filter((it) =>
    (f === 'all' || filterOf?.(it) === f) && (!extraFilter || extraFilter(it)) && (!q || matchesAll(hay.get(it), q)));
  const [uno, varios] = meta.unit || ['ficha', 'fichas'];
  const filtered = list.length !== items.length;

  return (
    <div id={`sec-${section}`} className="section">
      <SectionHeader section={section} />
      {before}
      <div className="toolbar">
        <div className="toolbar-row">
          <label className="filter-input">
            <Search size={16} aria-hidden="true" />
            <span className="sr-only">Filtrar {meta.title.toLowerCase()}</span>
            <input
              type="search"
              value={q}
              placeholder={`Filtrar ${varios}…`}
              onChange={(e) => setQ(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Escape' && q) { e.stopPropagation(); setQ(''); } }}
            />
            {q && (
              <button type="button" className="icon-btn icon-btn-sm" onClick={() => setQ('')} aria-label="Borrar filtro">
                <X size={14} />
              </button>
            )}
          </label>
          {extraControls}
          <p className="toolbar-count" aria-live="polite">
            {filtered ? <><strong>{list.length}</strong> de {items.length} {varios}</> : <>{items.length} {varios}</>}
          </p>
        </div>
        {options.length > 0 && (
          <FilterChips options={options} value={f} onChange={setFilter} total={items.length} label={filterLabel} allLabel={allLabel} />
        )}
      </div>

      {list.length === 0 ? (
        <div className="empty">
          <p>Ningún {uno} coincide{q ? <> con «{q}»</> : null}{f !== 'all' ? ' con este filtro' : ''}.</p>
          <div className="empty-actions">
            <button type="button" className="btn btn-quiet" onClick={() => { setQ(''); setFilter('all'); }}>Quitar filtros</button>
            <button type="button" className="btn btn-quiet" onClick={() => setSearchOpen(true)}>Buscar en toda la guía</button>
          </div>
        </div>
      ) : (
        <ul className={layout === 'cards' ? 'card-grid' : 'rows'}>
          {list.map((it) => {
            const id = kind.id(it);
            const r = row(it);
            const cat = r.cat ?? kind.cat(it);
            return (
              <li
                key={id}
                data-id={id}
                className={layout === 'cards' ? 'card' : 'row'}
                style={{ '--c': catColor(cat) }}
                aria-current={activeId === id ? 'true' : undefined}
              >
                {r.meta && <div className="row-meta">{r.meta}</div>}
                <div className="row-main">
                  <h2 className="row-title">
                    <a className="row-open" href={hrefFor(section, id, keepParams)} onClick={(e) => {
                      if (activeId === id) { e.preventDefault(); closeFicha(); }
                    }}>{r.title}</a>
                  </h2>
                  {r.sub && <p className="row-sub">{r.sub}</p>}
                  {r.body && <div className="row-body">{r.body}</div>}
                </div>
                {r.aside && <div className="row-aside">{r.aside}</div>}
              </li>
            );
          })}
        </ul>
      )}
      {after}
    </div>
  );
}
