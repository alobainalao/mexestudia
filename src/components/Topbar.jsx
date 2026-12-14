import { Menu, Search, Timer } from 'lucide-react';
import { useNav, hrefFor } from '../context/NavContext.jsx';
import { Brand } from './Sidebar.jsx';

const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform);

export default function Topbar() {
  const { section, setSearchOpen, setMenuOpen } = useNav();
  return (
    <header className="topbar">
      <button type="button" className="icon-btn menu-btn" onClick={() => setMenuOpen(true)} aria-label="Abrir menú">
        <Menu size={20} />
      </button>
      <div className="topbar-brand"><Brand /></div>
      <button type="button" className="search-trigger" onClick={() => setSearchOpen(true)} aria-label="Buscar en toda la guía">
        <Search size={17} aria-hidden="true" />
        <span className="search-trigger-text">Buscar personajes, hechos, lugares…</span>
        <kbd>{isMac ? '⌘' : 'Ctrl'} K</kbd>
      </button>
      {section !== 'simulacro' && (
        <a className="btn btn-primary topbar-cta" href={hrefFor('simulacro')}>
          <Timer size={17} aria-hidden="true" /> <span>Simulacro</span>
        </a>
      )}
    </header>
  );
}
