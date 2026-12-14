import { PUEBLOS_MAGICOS } from '../data/pueblosMagicos.js';
import { REGION_ORDER } from '../constants/catalog.js';
import { lugarOfPueblo } from '../lib/entities.js';
import { PUEBLOS_INFO } from '../data/staticHtml.js';
import Badge from '../components/Badge.jsx';
import InternalLink from '../components/InternalLink.jsx';
import ListSection from '../components/ListSection.jsx';
import RawHtml from '../components/RawHtml.jsx';

export default function PueblosMagicos() {
  return (
    <ListSection
      section="pueblos-magicos"
      items={PUEBLOS_MAGICOS}
      filterOf={(p) => p.region}
      filterOrder={REGION_ORDER}
      filterLabel="Filtrar por región"
      allLabel="Todas las regiones"
      before={<RawHtml html={PUEBLOS_INFO} className="guide-intro" />}
      row={(p) => {
        const lugar = lugarOfPueblo(p);
        return {
          meta: <><span className="date">Desde {p.año}</span><Badge cat={p.region} /></>,
          title: p.nombre,
          sub: p.estado,
          body: <p>{p.conocido}</p>,
          aside: lugar ? <p className="aside-line"><InternalLink section="lugares" id={lugar.id}>Ver en el mapa</InternalLink></p> : null,
        };
      }}
    />
  );
}
