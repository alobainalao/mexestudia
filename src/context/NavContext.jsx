import { createContext, useCallback, useContext, useState } from 'react';

const NavContext = createContext(null);

export function NavProvider({ children }) {
  const [section, setSection] = useState('inicio');
  const [search, setSearch] = useState('');
  const [pendingHighlight, setPendingHighlight] = useState(null); // {section, id, ts}
  const [focusTarget, setFocusTarget] = useState(null); // {id, ts} para el mapa

  // Navega a una sección; opcionalmente resalta una fila (data-id) tras el render.
  const navigate = useCallback((sec, id = null) => {
    setSection(sec);
    setSearch('');
    if (id) setPendingHighlight({ section: sec, id, ts: Date.now() });
    window.scrollTo(0, 0);
  }, []);

  // Va a Lugares y centra el mapa en un lugar concreto (equivalente a goToMap()).
  const focusLugar = useCallback((id) => {
    setSection('lugares');
    setSearch('');
    setFocusTarget({ id, ts: Date.now() });
    setPendingHighlight({ section: 'lugares', id, ts: Date.now() });
    window.scrollTo(0, 0);
  }, []);

  const value = { section, setSection, search, setSearch, navigate, focusLugar, pendingHighlight, focusTarget };
  return <NavContext.Provider value={value}>{children}</NavContext.Provider>;
}

export const useNav = () => useContext(NavContext);
