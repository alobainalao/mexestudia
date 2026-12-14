import { useEffect } from 'react';
import { NavProvider, useNav } from './context/NavContext.jsx';
import { StudyProvider } from './context/StudyContext.jsx';
import Sidebar from './components/Sidebar.jsx';
import Topbar from './components/Topbar.jsx';
import FichaDrawer from './components/FichaDrawer.jsx';
import SearchPalette from './components/SearchPalette.jsx';

import Inicio from './sections/Inicio.jsx';
import Simulacro from './sections/Simulacro.jsx';
import Repaso from './sections/Repaso.jsx';
import Personalidades from './sections/Personalidades.jsx';
import Hechos from './sections/Hechos.jsx';
import Tratados from './sections/Tratados.jsx';
import Obras from './sections/Obras.jsx';
import Lugares from './sections/Lugares.jsx';
import Civismo from './sections/Civismo.jsx';
import Cultura from './sections/Cultura.jsx';
import CulturasPre from './sections/CulturasPre.jsx';
import Presidentes from './sections/Presidentes.jsx';
import PueblosMagicos from './sections/PueblosMagicos.jsx';
import Deportes from './sections/Deportes.jsx';

const SECTIONS = {
  inicio: Inicio,
  simulacro: Simulacro,
  repaso: Repaso,
  personalidades: Personalidades,
  hechos: Hechos,
  tratados: Tratados,
  obras: Obras,
  lugares: Lugares,
  civismo: Civismo,
  cultura: Cultura,
  'culturas-pre': CulturasPre,
  presidentes: Presidentes,
  'pueblos-magicos': PueblosMagicos,
  deportes: Deportes,
};

// Atajos globales: Ctrl/⌘+K o "/" abren la búsqueda.
function useShortcuts() {
  const { setSearchOpen } = useNav();
  useEffect(() => {
    const onKey = (e) => {
      const typing = e.target.closest?.('input, textarea, select, [contenteditable="true"]');
      if ((e.key === 'k' || e.key === 'K') && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setSearchOpen((o) => !o);
      } else if (e.key === '/' && !typing) {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [setSearchOpen]);
}

function Shell() {
  const { section, params } = useNav();
  useShortcuts();
  const Active = SECTIONS[section] || Inicio;
  return (
    <div className="app">
      <a className="skip" href="#content">Saltar al contenido</a>
      <Sidebar />
      <div className="main">
        <Topbar />
        <main id="content" tabIndex={-1}>
          {/* key: un filtro que llega por la URL (p. ej. desde la línea del tiempo) reinicia la sección */}
          <Active key={`${section}?${params.f || ''}${params.tema || ''}${params.modo || ''}${params.fuente || ''}`} />
        </main>
      </div>
      <FichaDrawer />
      <SearchPalette />
    </div>
  );
}

export default function App() {
  return (
    <NavProvider>
      <StudyProvider>
        <Shell />
      </StudyProvider>
    </NavProvider>
  );
}
