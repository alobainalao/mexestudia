import { BookOpen, Bookmark, Timer, Trash2 } from 'lucide-react';
import { SECTIONS, catColor } from '../constants/catalog.js';
import { useNav, hrefFor } from '../context/NavContext.jsx';
import { useStudy } from '../context/StudyContext.jsx';
import { summary } from '../lib/entities.js';
import { plural } from '../lib/text.js';

// key "seccion/id" para fichas o "guia/seccion/titulo" para preguntas de las guías
function resolve(key) {
  if (key.startsWith('guia/')) {
    const [, section, ancla] = key.split('/');
    return { key, guia: true, section, ancla, title: ancla, sub: SECTIONS[section]?.title };
  }
  const i = key.indexOf('/');
  const s = summary(key.slice(0, i), key.slice(i + 1));
  return s ? { key, ...s } : null;
}

function Item({ it, extra, onRemove, removeLabel }) {
  const { setPeek } = useNav();
  const Icon = SECTIONS[it.section].icon;
  return (
    <li className="rep-item" style={{ '--c': it.cat ? catColor(it.cat) : 'var(--muted)' }}>
      {it.guia ? (
        <a className="rep-open" href={hrefFor(it.section, null, { a: it.ancla })}>
          <BookOpen size={16} aria-hidden="true" />
          <span><span className="rep-title">{it.title}</span><span className="rep-sub">Guía de {it.sub}</span></span>
        </a>
      ) : (
        <button type="button" className="rep-open" onClick={() => setPeek({ section: it.section, id: it.id })}>
          <Icon size={16} aria-hidden="true" />
          <span><span className="rep-title">{it.title}</span><span className="rep-sub">{SECTIONS[it.section].title}{it.sub ? `, ${it.sub}` : ''}</span></span>
        </button>
      )}
      {extra}
      <button type="button" className="icon-btn" onClick={onRemove} aria-label={`${removeLabel}: ${it.title}`} title={removeLabel}>
        <Trash2 size={16} />
      </button>
    </li>
  );
}

export default function Repaso() {
  const { marcados, fallos, toggleMarcado, quitarFallo } = useStudy();
  const marc = marcados.map(resolve).filter(Boolean);
  const fall = Object.entries(fallos)
    .sort((a, b) => b[1] - a[1])
    .map(([k, n]) => ({ ...resolve(k), n }))
    .filter((x) => x.title);
  const total = new Set([...marcados, ...Object.keys(fallos)]).size;

  return (
    <div id="sec-repaso" className="section repaso">
      <header className="sec-head">
        <div className="sec-head-text">
          <h1>Mi repaso</h1>
          <p>Las fichas que marcaste y las preguntas que fallaste en los simulacros. Se guardan en este navegador.</p>
        </div>
        {total > 0 && (
          <div className="sec-head-actions">
            <a className="btn btn-primary" href={hrefFor('simulacro', null, { fuente: 'repaso', modo: 'practica' })}>
              <Timer size={16} aria-hidden="true" /> Practicar con mi repaso
            </a>
          </div>
        )}
      </header>

      {total === 0 ? (
        <div className="empty empty-lg">
          <Bookmark size={28} aria-hidden="true" />
          <p>Tu repaso está vacío. Abre cualquier ficha y pulsa <strong>Agregar a mi repaso</strong>, o haz un simulacro: lo que falles aparecerá aquí.</p>
          <div className="empty-actions">
            <a className="btn btn-primary" href={hrefFor('simulacro')}><Timer size={16} aria-hidden="true" /> Hacer un simulacro</a>
          </div>
        </div>
      ) : (
        <div className="rep-cols">
          <section aria-labelledby="rep-fallos">
            <h2 id="rep-fallos">Para reforzar <span className="muted">{fall.length}</span></h2>
            <p className="muted rep-help">Cada acierto posterior en un simulacro resta un error; al llegar a cero, la ficha sale de esta lista.</p>
            {fall.length ? (
              <ul className="rep-list">
                {fall.map((it) => (
                  <Item key={it.key} it={it} onRemove={() => quitarFallo(it.key)} removeLabel="Quitar de la lista"
                    extra={<span className="rep-n" title="Veces que la fallaste">{plural(it.n, 'error', 'errores')}</span>} />
                ))}
              </ul>
            ) : <p className="muted">Sin errores pendientes.</p>}
          </section>
          <section aria-labelledby="rep-marcadas">
            <h2 id="rep-marcadas">Marcadas <span className="muted">{marc.length}</span></h2>
            <p className="muted rep-help">Fichas que guardaste para volver a leer.</p>
            {marc.length ? (
              <ul className="rep-list">
                {marc.map((it) => <Item key={it.key} it={it} onRemove={() => toggleMarcado(it.key)} removeLabel="Quitar marca" />)}
              </ul>
            ) : <p className="muted">Aún no marcas ninguna ficha.</p>}
          </section>
        </div>
      )}
    </div>
  );
}
