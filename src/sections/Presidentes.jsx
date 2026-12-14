import { PRESIDENTES } from '../data/presidentes.js';
import { PRES_ERA_ORDER } from '../constants/catalog.js';
import Badge from '../components/Badge.jsx';
import InternalLink from '../components/InternalLink.jsx';
import ListSection from '../components/ListSection.jsx';

export default function Presidentes() {
  return (
    <ListSection
      section="presidentes"
      items={PRESIDENTES}
      filterOf={(p) => p.era}
      filterOrder={PRES_ERA_ORDER}
      filterLabel="Filtrar por etapa"
      allLabel="Todos"
      row={(p) => ({
        meta: <><span className="ordinal" aria-label={`Número ${p.n}`}>{p.n}</span><span className="date">{p.periodo}</span></>,
        title: p.nombre,
        sub: p.partido,
        body: <p>{p.dato}</p>,
        aside: (
          <>
            <Badge cat={p.era} />
            {p.pid && <p className="aside-line"><InternalLink section="personalidades" id={p.pid}>Ver perfil</InternalLink></p>}
          </>
        ),
      })}
    />
  );
}
