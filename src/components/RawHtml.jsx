import { useNav } from '../context/NavContext.jsx';

// Renderiza HTML estático (bloques del monolito) y delega la navegación:
// cualquier click sobre un elemento con data-nav-sec dispara navigate().
export default function RawHtml({ html, className }) {
  const { navigate } = useNav();
  const onClick = (e) => {
    const el = e.target.closest('[data-nav-sec]');
    if (!el) return;
    navigate(el.getAttribute('data-nav-sec'), el.getAttribute('data-nav-id') || null);
  };
  return <div className={className} onClick={onClick} dangerouslySetInnerHTML={{ __html: html }} />;
}
