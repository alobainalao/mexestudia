import { hrefFor } from '../context/NavContext.jsx';

// Enlace a otra ficha: abre su sección con la ficha desplegada.
export default function InternalLink({ section, id, params, children, className = 'lnk' }) {
  return <a className={className} href={hrefFor(section, id, params)}>{children}</a>;
}
