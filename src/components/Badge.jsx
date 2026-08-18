// Equivalente a badgeCat(cat): <span class="badge b-<cat>">Cat</span>
export default function Badge({ cat }) {
  const label = cat.charAt(0).toUpperCase() + cat.slice(1);
  return <span className={`badge b-${cat}`}>{label}</span>;
}
