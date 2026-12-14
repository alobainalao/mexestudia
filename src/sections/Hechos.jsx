import { HECHOS } from '../data/hechos.js';
import { ERA_ORDER, catColor, eraOf } from '../constants/catalog.js';
import { lugarOfHecho, summary } from '../lib/entities.js';
import { sortYear } from '../lib/text.js';
import Badge from '../components/Badge.jsx';
import InternalLink from '../components/InternalLink.jsx';
import ListSection from '../components/ListSection.jsx';

// Orden cronológico; lo que no tiene año (fiestas anuales) va al final.
const ORDENADOS = HECHOS.map((h, i) => ({ h, i, y: sortYear(h.fecha) }))
  .sort((a, b) => (a.y ?? 1e9) - (b.y ?? 1e9) || a.i - b.i)
  .map((x) => x.h);

const nombreCorto = (n) => n.split(' ').slice(0, 2).join(' ');

export default function Hechos() {
  return (
    <ListSection
      section="hechos"
      items={ORDENADOS}
      filterOf={(h) => eraOf(h.cat)}
      filterOrder={ERA_ORDER}
      filterLabel="Filtrar por época"
      allLabel="Todas las épocas"
      row={(h) => {
        const lugar = lugarOfHecho(h);
        const pers = h.pers.map((id) => summary('personalidades', id)).filter(Boolean);
        const docs = h.docs.map((id) => summary('tratados', id)).filter(Boolean);
        return {
          cat: eraOf(h.cat),
          meta: <><span className="date" style={{ color: catColor(eraOf(h.cat)) }}>{h.fecha}</span><Badge cat={h.cat} /></>,
          title: h.evento,
          body: <p>{h.sig}</p>,
          aside: (
            <>
              <p className="aside-line">
                {lugar ? <InternalLink section="lugares" id={lugar.id}>{h.lugar}</InternalLink> : <span className="muted">{h.lugar}</span>}
              </p>
              {pers.length > 0 && (
                <p className="aside-line">{pers.map((p, i) => <span key={p.id}>{i > 0 && ', '}<InternalLink section="personalidades" id={p.id}>{nombreCorto(p.title)}</InternalLink></span>)}</p>
              )}
              {docs.map((d) => <p key={d.id} className="aside-line"><InternalLink section="tratados" id={d.id}>{d.title}</InternalLink></p>)}
            </>
          ),
        };
      }}
    />
  );
}
