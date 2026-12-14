import { DEPORTISTAS } from '../data/deportistas.js';
import { PERSONALIDADES } from '../data/personalidades.js';
import { deporteOf } from '../constants/catalog.js';
import { DEPORTES_SCIENCE } from '../data/staticHtml.js';
import Badge from '../components/Badge.jsx';
import InternalLink from '../components/InternalLink.jsx';
import ListSection from '../components/ListSection.jsx';
import RawHtml from '../components/RawHtml.jsx';

const conPerfil = new Set(PERSONALIDADES.map((p) => p.id));

export default function Deportes() {
  return (
    <ListSection
      section="deportes"
      items={DEPORTISTAS}
      filterOf={(d) => deporteOf(d.deporte)}
      filterOrder={[]}
      filterLabel="Filtrar por deporte"
      allLabel="Todos"
      row={(d) => ({
        cat: deporteOf(d.deporte),
        meta: <><span className="date">{d.periodo}</span><Badge cat={deporteOf(d.deporte)} /></>,
        title: d.nombre,
        sub: d.estado,
        body: <p>{d.logro}</p>,
        aside: conPerfil.has(d.id) ? <p className="aside-line"><InternalLink section="personalidades" id={d.id}>Ver perfil</InternalLink></p> : null,
      })}
      after={<><h2 className="guide-title">Ciencia y deporte en contexto</h2><RawHtml html={DEPORTES_SCIENCE} /></>}
    />
  );
}
