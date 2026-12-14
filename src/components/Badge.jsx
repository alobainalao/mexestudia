import { catColor, catLabel } from '../constants/catalog.js';

// Etiqueta de categoría con el color de su época o ámbito.
export default function Badge({ cat, label }) {
  if (!cat) return null;
  return <span className="badge" style={{ '--c': catColor(cat) }}>{label || catLabel(cat)}</span>;
}
