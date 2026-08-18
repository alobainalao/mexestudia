import { useNav } from '../context/NavContext.jsx';
import { SECTION_TITLES } from '../constants/maps.js';

export default function Topbar() {
  const { section, search, setSearch } = useNav();
  return (
    <div id="topbar">
      <h2 id="topbar-title">{SECTION_TITLES[section] || section}</h2>
      <div className="search-wrap">
        <span>🔍</span>
        <input
          type="text"
          id="search-input"
          placeholder="Buscar…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
    </div>
  );
}
