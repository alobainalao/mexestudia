import { useEffect } from 'react';
import { useNav } from '../context/NavContext.jsx';

// Al llegar a una sección con una ficha abierta, lleva su fila a la vista si no se ve.
export function useHighlight(section) {
  const { section: current, id } = useNav();
  useEffect(() => {
    if (!id || current !== section) return;
    const t = setTimeout(() => {
      const row = document.querySelector(`#sec-${section} [data-id="${CSS.escape(id)}"]`);
      if (!row) return;
      const r = row.getBoundingClientRect();
      const top = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--topbar-h')) || 60;
      if (r.top < top + 60 || r.bottom > window.innerHeight) {
        // lejos (o movimiento reducido): salto directo; cerca: desplazamiento suave
        const lejos = Math.abs(r.top - window.innerHeight / 2) > window.innerHeight * 1.5;
        const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
        row.scrollIntoView({ behavior: lejos || reduce ? 'auto' : 'smooth', block: 'center' });
      }
    }, 60);
    return () => clearTimeout(t);
  }, [id, current, section]);
}
