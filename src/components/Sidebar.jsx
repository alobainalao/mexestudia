import { useNav } from '../context/NavContext.jsx';
import { NAV_GROUPS } from '../constants/maps.js';

export default function Sidebar() {
  const { section, navigate } = useNav();
  return (
    <aside id="sidebar">
      <div className="sb-logo">
        <div className="eagle">🦅</div>
        <h1>MexEstudia</h1>
        <p>Naturalización Mexicana</p>
      </div>
      <nav>
        {NAV_GROUPS.map((g) => (
          <div key={g.group}>
            <div className="nav-section">{g.group}</div>
            {g.items.map((it) => (
              <div
                key={it.section}
                className={`nav-item${section === it.section ? ' active' : ''}`}
                onClick={() => navigate(it.section)}
              >
                <span className="ic">{it.ic}</span>
                <span>{it.label}</span>
              </div>
            ))}
          </div>
        ))}
      </nav>
    </aside>
  );
}
