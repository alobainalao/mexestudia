import { useEffect, useMemo, useRef } from 'react';
import { useNav } from '../context/NavContext.jsx';
import { cleanGuideHtml } from '../lib/guide.js';
import { norm } from '../lib/text.js';

// Renderiza las guías en HTML. Los enlaces data-nav-* navegan dentro de la app y
// el parámetro ?a=<título> lleva a la tarjeta correspondiente y la resalta.
export default function RawHtml({ html, className }) {
  const { navigate, params } = useNav();
  const ref = useRef(null);
  const clean = useMemo(() => cleanGuideHtml(html), [html]);

  useEffect(() => {
    if (!params.a || !ref.current) return;
    const target = norm(params.a);
    const h = [...ref.current.querySelectorAll('h3, h4, .cult-card-hd')].find((el) => norm(el.textContent) === target);
    const card = h?.closest('.info-card, .cult-card, .simbolo-row, .table-wrap');
    if (!card) return;
    card.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    card.classList.remove('flash');
    void card.offsetWidth;
    card.classList.add('flash');
  }, [params.a, clean]);

  const onClick = (e) => {
    const el = e.target.closest('[data-nav-sec]');
    if (!el) return;
    navigate(el.getAttribute('data-nav-sec'), el.getAttribute('data-nav-id') || null);
  };
  const onKey = (e) => {
    if (e.key === 'Enter' && e.target.matches('[data-nav-sec]')) onClick(e);
  };

  // Los enlaces del HTML son <span>/<strong>: se vuelven enfocables con el teclado.
  useEffect(() => {
    ref.current?.querySelectorAll('[data-nav-sec]').forEach((el) => {
      el.setAttribute('tabindex', '0');
      el.setAttribute('role', 'link');
    });
  }, [clean]);

  return <div ref={ref} className={`guide ${className || ''}`} onClick={onClick} onKeyDown={onKey} dangerouslySetInnerHTML={{ __html: clean }} />;
}
