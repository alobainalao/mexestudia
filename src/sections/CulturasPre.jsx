import { CULTURAS } from '../data/culturas.js';
import { REGION_ORDER } from '../constants/catalog.js';
import { CULTURAS_PRE_EXTRA } from '../data/staticHtml.js';
import Badge from '../components/Badge.jsx';
import ListSection from '../components/ListSection.jsx';
import RawHtml from '../components/RawHtml.jsx';

export default function CulturasPre() {
  return (
    <ListSection
      section="culturas-pre"
      items={CULTURAS}
      filterOf={(c) => c.region}
      filterOrder={REGION_ORDER}
      filterLabel="Filtrar por región"
      allLabel="Todas las regiones"
      layout="cards"
      row={(c) => ({
        meta: <><span className="date">{c.periodo}</span><Badge cat={c.region} /></>,
        title: c.nombre,
        sub: c.apodo,
        body: (
          <>
            <p className="dato">{c.dato}</p>
            <dl className="mini-fields">
              <div><dt>Dónde</dt><dd>{c.estados}</dd></div>
              <div><dt>Sitios</dt><dd>{c.sitios}</dd></div>
            </dl>
          </>
        ),
      })}
      after={<><h2 className="guide-title">Rasgos comunes de Mesoamérica</h2><RawHtml html={CULTURAS_PRE_EXTRA} /></>}
    />
  );
}
