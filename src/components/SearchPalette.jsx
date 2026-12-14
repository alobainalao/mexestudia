import { useEffect, useMemo, useRef, useState } from 'react';
import { BookOpen, Search } from 'lucide-react';
import { NAV_GROUPS, SECTIONS, catColor } from '../constants/catalog.js';
import { useNav } from '../context/NavContext.jsx';
import { SEARCH_INDEX } from '../lib/entities.js';
import { guideIndex } from '../lib/guide.js';
import { matchesAll, searchTerms } from '../lib/text.js';

const ORDER = NAV_GROUPS.flatMap((g) => g.items);
const POR_SECCION = 5;

function buscar(q) {
  const terms = searchTerms(q);
  if (!terms.length) return [];
  const score = (e) => (e.titleN.startsWith(terms[0]) ? 3 : matchesAll(e.titleN, q) ? 2 : 1);
  const hits = SEARCH_INDEX.filter((e) => matchesAll(e.hay, q)).map((e) => ({ ...e, score: score(e) }));
  const notas = guideIndex().filter((n) => matchesAll(n.hay, q)).map((n) => ({ ...n, score: 0 }));
  const groups = [];
  for (const section of ORDER) {
    const inSec = hits.filter((h) => h.section === section).sort((a, b) => b.score - a.score);
    const nts = notas.filter((n) => n.section === section);
    const all = [...inSec, ...nts];
    if (all.length) groups.push({ section, total: all.length, items: all.slice(0, POR_SECCION) });
  }
  return groups.sort((a, b) => Math.max(...b.items.map((i) => i.score)) - Math.max(...a.items.map((i) => i.score)));
}

export default function SearchPalette() {
  const { searchOpen, setSearchOpen, navigate } = useNav();
  const [q, setQ] = useState('');
  const [active, setActive] = useState(0);
  const inputRef = useRef(null);
  const listRef = useRef(null);

  useEffect(() => {
    if (searchOpen) {
      setQ('');
      setActive(0);
    }
  }, [searchOpen]);

  const groups = useMemo(() => (searchOpen ? buscar(q) : []), [q, searchOpen]);
  const flat = useMemo(() => {
    if (q.trim()) return groups.flatMap((g) => g.items);
    return ORDER.map((s) => ({ section: s, id: null, title: SECTIONS[s].title, isSection: true }));
  }, [groups, q]);

  useEffect(() => setActive(0), [q]);
  useEffect(() => {
    listRef.current?.querySelector('[data-active="true"]')?.scrollIntoView({ block: 'nearest' });
  }, [active]);

  if (!searchOpen) return null;

  const go = (it) => {
    setSearchOpen(false);
    if (it.ancla) navigate(it.section, null, { a: it.ancla });
    else navigate(it.section, it.id);
  };

  const onKey = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive((a) => Math.min(a + 1, flat.length - 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
    else if (e.key === 'Enter' && flat[active]) { e.preventDefault(); go(flat[active]); }
    else if (e.key === 'Escape') { e.preventDefault(); setSearchOpen(false); }
  };

  let idx = -1;
  const renderItem = (it) => {
    idx += 1;
    const i = idx;
    const Icon = SECTIONS[it.section].icon;
    return (
      <li key={`${it.section}/${it.id || it.ancla || it.title}/${i}`}>
        <button
          type="button"
          className="pal-item"
          data-active={active === i}
          onMouseMove={() => setActive(i)}
          onClick={() => go(it)}
          id={`pal-${i}`}
          role="option"
          aria-selected={active === i}
        >
          {it.isSection ? <Icon size={16} aria-hidden="true" />
            : it.ancla ? <BookOpen size={15} aria-hidden="true" className="pal-guide" />
              : <span className="pal-dot" style={{ '--c': catColor(it.cat) }} aria-hidden="true" />}
          <span className="pal-text">
            <span className="pal-title">{it.title}</span>
            {it.sub && <span className="pal-sub">{it.sub}</span>}
          </span>
        </button>
      </li>
    );
  };

  return (
    <div className="pal-wrap" onMouseDown={(e) => { if (e.target === e.currentTarget) setSearchOpen(false); }}>
      <div className="pal" role="dialog" aria-modal="true" aria-label="Buscar en la guía">
        <label className="pal-input">
          <Search size={18} aria-hidden="true" />
          <input
            ref={inputRef}
            autoFocus
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={onKey}
            placeholder="Busca un personaje, hecho, lugar, artículo…"
            role="combobox"
            aria-expanded="true"
            aria-controls="pal-list"
            aria-activedescendant={flat[active] ? `pal-${active}` : undefined}
            autoComplete="off"
            spellCheck="false"
          />
          <kbd>Esc</kbd>
        </label>
        <div className="pal-list" id="pal-list" ref={listRef} role="listbox">
          {!q.trim() ? (
            <section>
              <h3>Ir a una sección</h3>
              <ul>{flat.map(renderItem)}</ul>
            </section>
          ) : groups.length === 0 ? (
            <p className="pal-empty">Nada coincide con «{q}». Prueba con un apellido, un año o una palabra clave, por ejemplo «1917» o «Juárez».</p>
          ) : (
            groups.map((g) => (
              <section key={g.section}>
                <h3>
                  {SECTIONS[g.section].title}
                  {g.total > g.items.length && <span> {g.items.length} de {g.total}</span>}
                </h3>
                <ul>{g.items.map(renderItem)}</ul>
              </section>
            ))
          )}
        </div>
        <p className="pal-foot"><kbd>↑</kbd><kbd>↓</kbd> para moverte, <kbd>Enter</kbd> para abrir</p>
      </div>
    </div>
  );
}
