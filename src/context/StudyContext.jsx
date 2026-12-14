import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

// Progreso de estudio guardado en este navegador: fichas marcadas, errores del
// simulador (para repasar) e historial de simulacros.
const STORE_KEY = 'mexestudia:estudio:v1';
const EMPTY = { marcados: [], fallos: {}, historial: [] };

function load() {
  try {
    const raw = window.localStorage.getItem(STORE_KEY);
    return raw ? { ...EMPTY, ...JSON.parse(raw) } : EMPTY;
  } catch {
    return EMPTY;
  }
}

const StudyContext = createContext(null);

export function StudyProvider({ children }) {
  const [state, setState] = useState(load);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORE_KEY, JSON.stringify(state));
    } catch {
      /* sin almacenamiento (modo privado): el progreso dura solo esta sesión */
    }
  }, [state]);

  const toggleMarcado = useCallback((key) => {
    setState((s) => ({
      ...s,
      marcados: s.marcados.includes(key) ? s.marcados.filter((k) => k !== key) : [key, ...s.marcados],
    }));
  }, []);

  const quitarFallo = useCallback((key) => {
    setState((s) => {
      const fallos = { ...s.fallos };
      delete fallos[key];
      return { ...s, fallos };
    });
  }, []);

  // Un error suma; un acierto posterior sobre la misma ficha resta hasta quitarla.
  const registrarSimulacro = useCallback(({ aciertos, total, modo, segundos, respuestas }) => {
    setState((s) => {
      const fallos = { ...s.fallos };
      respuestas.forEach(({ key, ok }) => {
        if (!ok) fallos[key] = (fallos[key] || 0) + 1;
        else if (fallos[key]) {
          fallos[key] -= 1;
          if (fallos[key] <= 0) delete fallos[key];
        }
      });
      const historial = [{ fecha: Date.now(), aciertos, total, modo, segundos }, ...s.historial].slice(0, 30);
      return { ...s, fallos, historial };
    });
  }, []);

  const value = useMemo(() => ({
    ...state,
    isMarcado: (key) => state.marcados.includes(key),
    toggleMarcado, quitarFallo, registrarSimulacro,
    pendientes: state.marcados.length + Object.keys(state.fallos).filter((k) => !state.marcados.includes(k)).length,
  }), [state, toggleMarcado, quitarFallo, registrarSimulacro]);

  return <StudyContext.Provider value={value}>{children}</StudyContext.Provider>;
}

export const useStudy = () => useContext(StudyContext);
