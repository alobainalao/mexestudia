import { PERSONALIDADES } from '../data/personalidades.js';
import { ERA_ORDER } from '../constants/catalog.js';
import Badge from '../components/Badge.jsx';
import InternalLink from '../components/InternalLink.jsx';
import ListSection from '../components/ListSection.jsx';

const ORDER = [...ERA_ORDER, '|', 'literatura', 'arte', 'musica', 'cine', 'ciencia', 'deporte', 'diplomacia'];

export default function Personalidades() {
  return (
    <ListSection
      section="personalidades"
      items={PERSONALIDADES}
      filterOf={(p) => p.cat}
      filterOrder={ORDER}
      filterLabel="Filtrar por época o ámbito"
      allLabel="Todos"
      row={(p) => ({
        meta: <><span className="date">{p.periodo}</span><Badge cat={p.cat} /></>,
        title: p.nombre,
        sub: p.apodo,
        body: p.frase ? <blockquote className="frase">{p.frase}</blockquote> : null,
        aside: [...p.hechos, ...p.obras].length ? (
          <ul className="aside-list">
            {[...p.hechos, ...p.obras].slice(0, 4).map((r) => (
              <li key={`${r.s}/${r.id}`}><InternalLink section={r.s} id={r.id}>{r.t}</InternalLink></li>
            ))}
          </ul>
        ) : null,
      })}
    />
  );
}
