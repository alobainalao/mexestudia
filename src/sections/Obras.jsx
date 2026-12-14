import { OBRAS } from '../data/obras.js';
import { summary } from '../lib/entities.js';
import Badge from '../components/Badge.jsx';
import InternalLink from '../components/InternalLink.jsx';
import ListSection from '../components/ListSection.jsx';

export default function Obras() {
  return (
    <ListSection
      section="obras"
      items={OBRAS}
      filterOf={(o) => o.tipo}
      filterOrder={['literatura', 'pintura', 'musica', 'arquitectura', 'artesania']}
      filterLabel="Filtrar por tipo de obra"
      allLabel="Todas"
      row={(o) => {
        const autor = summary('personalidades', o.autor);
        const hecho = o.hecho ? summary('hechos', o.hecho) : null;
        return {
          meta: <><span className="date">{o.año}</span><Badge cat={o.tipo} /></>,
          title: o.titulo,
          sub: autor ? <InternalLink section="personalidades" id={autor.id}>{autor.title}</InternalLink> : null,
          body: <p>{o.desc}</p>,
          aside: hecho ? <p className="aside-line"><span className="muted">Relacionada con </span><InternalLink section="hechos" id={hecho.id}>{hecho.title}</InternalLink></p> : null,
        };
      }}
    />
  );
}
