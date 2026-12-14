import { useEffect, useRef } from 'react';
import { Bookmark, BookmarkCheck, MapPin, X } from 'lucide-react';
import { SECTIONS, catColor, catLabel, deporteOf } from '../constants/catalog.js';
import { useNav, hrefFor } from '../context/NavContext.jsx';
import { useStudy } from '../context/StudyContext.jsx';
import { KINDS, getEntity, isEntitySection, keyOf, relationsOf } from '../lib/entities.js';
import Badge from './Badge.jsx';

// Campos que se muestran en la ficha de cada tipo (en orden de lectura).
const FIELDS = {
  personalidades: (p) => [['Periodo', p.periodo], ['Frase o rasgo', p.frase, 'quote']],
  hechos: (h) => [['Fecha', h.fecha], ['Lugar', h.lugar], ['Por qué importa', h.sig, 'lead']],
  tratados: (t) => [['Año', t.año], ['Autor o firmantes', t.autor], ['Contexto', t.contexto], ['Impacto', t.impacto, 'lead']],
  obras: (o) => [['Año', o.año], ['De qué trata', o.desc, 'lead']],
  lugares: (l) => [['Estado', l.estado], ['Época', l.epoca], ['Descripción', l.desc, 'lead']],
  'culturas-pre': (c) => [
    ['Periodo', c.periodo], ['Estados actuales', c.estados], ['Dato clave', c.dato, 'lead'],
    ['Sitios', c.sitios], ['Deidades', c.dioses], ['Aportaciones', c.aportaciones],
  ],
  presidentes: (p) => [['Periodo', p.periodo], ['Partido o corriente', p.partido], ['Dato clave', p.dato, 'lead']],
  'pueblos-magicos': (p) => [['Estado', p.estado], ['Nombramiento', p.año], ['Famoso por', p.conocido, 'lead']],
  deportes: (d) => [['Deporte', catLabel(deporteOf(d.deporte))], ['Periodo', d.periodo], ['Origen', d.estado], ['Logros', d.logro, 'lead']],
};

export default function FichaDrawer() {
  const nav = useNav();
  const { peek, setPeek } = nav;
  // Vistazo (desde simulacro o repaso) o ficha de la ruta actual
  const { section, id } = peek || nav;
  const closeFicha = peek ? () => setPeek(null) : nav.closeFicha;
  const { isMarcado, toggleMarcado } = useStudy();
  const ref = useRef(null);
  const returnFocus = useRef(null);
  const item = isEntitySection(section) && id ? getEntity(section, id) : null;
  // En vistazo, los enlaces cambian la ficha sin salir de la página.
  const follow = (e, s, i) => {
    if (!peek) return;
    e.preventDefault();
    setPeek({ section: s, id: i });
  };
  const open = Boolean(item);

  useEffect(() => {
    document.body.classList.toggle('ficha-open', open);
    if (open) {
      if (!returnFocus.current) returnFocus.current = document.activeElement;
      ref.current?.focus({ preventScroll: true });
      ref.current?.scrollTo?.(0, 0);
    } else if (returnFocus.current) {
      returnFocus.current.focus?.({ preventScroll: true });
      returnFocus.current = null;
    }
  }, [open, id]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === 'Escape' && !e.defaultPrevented) closeFicha(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, closeFicha]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!item) return null;

  const kind = KINDS[section];
  const meta = SECTIONS[section];
  const Icon = meta.icon;
  const key = keyOf(section, id);
  const marcado = isMarcado(key);
  const relations = relationsOf(section, item);
  const lugarRel = section === 'lugares'
    ? null
    : relations.find((g) => g.links.some((l) => l.section === 'lugares'))?.links.find((l) => l.section === 'lugares');

  return (
    <>
      <div className="scrim" onClick={closeFicha} aria-hidden="true" />
      <aside ref={ref} className="ficha" role="dialog" aria-labelledby="ficha-title" tabIndex={-1}>
        <div className="ficha-top">
          <a className="ficha-kind" href={hrefFor(section)} onClick={(e) => { e.preventDefault(); closeFicha(); }}>
            <Icon size={15} aria-hidden="true" /> {meta.title}
          </a>
          <button type="button" className="icon-btn" onClick={closeFicha} aria-label="Cerrar ficha">
            <X size={18} />
          </button>
        </div>

        <div className="ficha-head" style={{ '--c': catColor(kind.cat(item)) }}>
          <Badge cat={kind.cat(item)} />
          <h2 id="ficha-title">{kind.title(item)}</h2>
          {['personalidades', 'culturas-pre'].includes(section) && kind.sub(item) && <p className="ficha-sub">{kind.sub(item)}</p>}
        </div>

        <div className="ficha-actions">
          <button type="button" className={`btn ${marcado ? 'btn-on' : 'btn-quiet'}`} aria-pressed={marcado} onClick={() => toggleMarcado(key)}>
            {marcado ? <BookmarkCheck size={16} aria-hidden="true" /> : <Bookmark size={16} aria-hidden="true" />}
            {marcado ? 'En mi repaso' : 'Agregar a mi repaso'}
          </button>
          {section === 'lugares' && (
            <button type="button" className="btn btn-quiet" onClick={() => window.dispatchEvent(new CustomEvent('mexestudia:centrar-lugar', { detail: id }))}>
              <MapPin size={16} aria-hidden="true" /> Centrar en el mapa
            </button>
          )}
          {lugarRel && (
            <a className="btn btn-quiet" href={hrefFor('lugares', lugarRel.id)} onClick={() => peek && setPeek(null)}>
              <MapPin size={16} aria-hidden="true" /> Ver en el mapa
            </a>
          )}
        </div>

        <dl className="ficha-fields">
          {FIELDS[section](item).filter(([, v]) => v !== '' && v != null).map(([label, value, variant]) => (
            <div key={label} className={`field${variant ? ` field-${variant}` : ''}`}>
              <dt>{label}</dt>
              <dd>{variant === 'quote' ? <blockquote className="frase">{value}</blockquote> : value}</dd>
            </div>
          ))}
        </dl>

        {relations.length > 0 && (
          <div className="ficha-rel">
            {relations.map((g) => (
              <section key={g.label}>
                <h3>{g.label}</h3>
                <ul>
                  {g.links.map((l) => (
                    <li key={`${l.section}/${l.id}`}>
                      <a href={hrefFor(l.section, l.id)} onClick={(e) => follow(e, l.section, l.id)}>
                        <span className="rel-title">{l.title}</span>
                        {l.sub && <span className="rel-sub">{l.sub}</span>}
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        )}
      </aside>
    </>
  );
}
