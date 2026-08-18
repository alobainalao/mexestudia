import { NavProvider, useNav } from './context/NavContext.jsx';
import Sidebar from './components/Sidebar.jsx';
import Topbar from './components/Topbar.jsx';

import Inicio from './sections/Inicio.jsx';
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

function Content() {
  const { section } = useNav();
  const Active = SECTIONS[section] || Inicio;
  return (
    <div id="main">
      <Topbar />
      <div id="content">
        <Active />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <NavProvider>
      <Sidebar />
      <Content />
    </NavProvider>
  );
}
