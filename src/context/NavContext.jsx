import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { SECTIONS } from '../constants/catalog.js';

const NavContext = createContext(null);

// Rutas con hash: #/seccion, #/seccion/id, #/seccion?f=filtro
// Así funcionan el botón Atrás, los marcadores y los enlaces compartidos.
export function parseHash(hash) {
  const raw = String(hash || '').replace(/^#\/?/, '');
  const [path, qs = ''] = raw.split('?');
  const [sec, ...rest] = path.split('/').filter(Boolean).map(decodeURIComponent);
  const section = sec && SECTIONS[sec] ? sec : 'inicio';
  return { section, id: rest.join('/') || null, params: Object.fromEntries(new URLSearchParams(qs)) };
}

export function hrefFor(section, id = null, params = null) {
  let h = `#/${section}`;
  if (id) h += `/${encodeURIComponent(id)}`;
  const qs = params ? new URLSearchParams(Object.entries(params).filter(([, v]) => v != null && v !== '')).toString() : '';
  return qs ? `${h}?${qs}` : h;
}

export function NavProvider({ children }) {
  const [route, setRoute] = useState(() => parseHash(window.location.hash));
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  // Ficha abierta "de vistazo" sin salir de la página actual (simulacro, repaso).
  const [peek, setPeek] = useState(null);
  const prevSection = useRef(route.section);

  useEffect(() => {
    const onHash = () => setRoute(parseHash(window.location.hash));
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  // Al cambiar de sección: arriba del todo, menú cerrado y título de la pestaña.
  useEffect(() => {
    if (prevSection.current !== route.section) {
      window.scrollTo(0, 0);
      prevSection.current = route.section;
    }
    setMenuOpen(false);
    setPeek(null);
    const t = SECTIONS[route.section]?.title;
    document.title = route.section === 'inicio' ? 'MexEstudia · Examen de naturalización' : `${t} · MexEstudia`;
  }, [route.section]);

  const navigate = useCallback((section, id = null, params = null) => {
    const next = hrefFor(section, id, params);
    if (window.location.hash === next) setRoute(parseHash(next));
    else window.location.hash = next;
  }, []);

  const closeFicha = useCallback(() => {
    const r = parseHash(window.location.hash);
    navigate(r.section, null, Object.keys(r.params).length ? r.params : null);
  }, [navigate]);

  // Compatibilidad con el resto de la app: centrar un lugar en el mapa.
  const focusLugar = useCallback((id) => navigate('lugares', id), [navigate]);

  const value = useMemo(() => ({
    ...route, navigate, closeFicha, focusLugar,
    searchOpen, setSearchOpen, menuOpen, setMenuOpen, peek, setPeek,
  }), [route, navigate, closeFicha, focusLugar, searchOpen, menuOpen, peek]);

  return <NavContext.Provider value={value}>{children}</NavContext.Provider>;
}

export const useNav = () => useContext(NavContext);
