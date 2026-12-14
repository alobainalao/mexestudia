import { TRATADOS } from '../data/tratados.js';
import { sortYear } from '../lib/text.js';
import { summary } from '../lib/entities.js';
import Badge from '../components/Badge.jsx';
import InternalLink from '../components/InternalLink.jsx';
import ListSection from '../components/ListSection.jsx';

const ORDENADOS = TRATADOS.map((t, i) => ({ t, i, y: sortYear(t.año) }))
  .sort((a, b) => (a.y ?? 1e9) - (b.y ?? 1e9) || a.i - b.i)
  .map((x) => x.t);

export default function Tratados() {
  return (
    <ListSection
      section="tratados"
      items={ORDENADOS}
      filterOf={(t) => t.tipo}
      filterOrder={['constitucion', 'plan', 'tratado', 'ley']}
      filterLabel="Filtrar por tipo de documento"
      allLabel="Todos"
      row={(t) => {
        const pers = t.pers.map((id) => summary('personalidades', id)).filter(Boolean);
        return {
          meta: <><span className="date">{t.año}</span><Badge cat={t.tipo} /></>,
          title: t.nombre,
          sub: t.autor,
          body: <><p>{t.impacto}</p>{t.contexto && <p className="muted">{t.contexto}</p>}</>,
          aside: pers.length ? (
            <ul className="aside-list">
              {pers.map((p) => <li key={p.id}><InternalLink section="personalidades" id={p.id}>{p.title}</InternalLink></li>)}
            </ul>
          ) : null,
        };
      }}
    />
  );
}
