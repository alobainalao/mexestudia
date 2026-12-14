import { X } from 'lucide-react';
import { NAV_GROUPS, SECTIONS } from '../constants/catalog.js';
import { useNav, hrefFor } from '../context/NavContext.jsx';
import { useStudy } from '../context/StudyContext.jsx';

export function Brand() {
  return (
    <a className="brand" href={hrefFor('inicio')}>
      <span className="brand-flag" aria-hidden="true"><i /><i /><i /></span>
      <span className="brand-name">MexEstudia</span>
    </a>
  );
}

export default function Sidebar() {
  const { section, menuOpen, setMenuOpen } = useNav();
  const { pendientes } = useStudy();
  return (
    <>
      <div className="sidebar-scrim" data-open={menuOpen} onClick={() => setMenuOpen(false)} aria-hidden="true" />
      <aside className="sidebar" data-open={menuOpen} aria-label="Secciones">
        <div className="sidebar-head">
          <Brand />
          <button type="button" className="icon-btn sidebar-close" onClick={() => setMenuOpen(false)} aria-label="Cerrar menú">
            <X size={18} />
          </button>
        </div>
        <p className="sidebar-tag">Guía para el examen de naturalización de la SRE</p>
        <nav>
          {NAV_GROUPS.map((g) => (
            <div key={g.group} className="nav-group">
              <h2 className="nav-group-title">{g.group}</h2>
              <ul>
                {g.items.map((s) => {
                  const { icon: Icon, short, title } = SECTIONS[s];
                  return (
                    <li key={s}>
                      <a className="nav-item" href={hrefFor(s)} aria-current={section === s ? 'page' : undefined}>
                        <Icon size={17} aria-hidden="true" />
                        <span>{s === 'simulacro' ? short : title}</span>
                        {s === 'repaso' && pendientes > 0 && <span className="nav-count" aria-label={`${pendientes} pendientes`}>{pendientes}</span>}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>
      </aside>
    </>
  );
}
