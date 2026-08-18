import { useEffect } from 'react';
import { useNav } from '../context/NavContext.jsx';

// Replica highlight() del monolito: tras navegar, hace scroll a tr[data-id]
// dentro de #sec-<section> y le aplica la clase .hl temporalmente.
export function useHighlight(section) {
  const { pendingHighlight } = useNav();
  useEffect(() => {
    if (!pendingHighlight || pendingHighlight.section !== section) return;
    const t = setTimeout(() => {
      const sel = `#sec-${section} tr[data-id="${CSS.escape(pendingHighlight.id)}"]`;
      const row = document.querySelector(sel);
      if (row) {
        row.scrollIntoView({ behavior: 'smooth', block: 'center' });
        row.classList.add('hl');
        setTimeout(() => row.classList.remove('hl'), 2500);
      }
    }, 150);
    return () => clearTimeout(t);
  }, [pendingHighlight, section]);
}
