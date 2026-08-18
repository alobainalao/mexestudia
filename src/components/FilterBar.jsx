// Fila de botones .fbtn reutilizable.
// options: [{value, label}], value: filtro activo, onChange(value)
export default function FilterBar({ id, options, value, onChange }) {
  return (
    <div className="filter-row" id={id}>
      {options.map((o) => (
        <button
          key={o.value}
          className={`fbtn${value === o.value ? ' on' : ''}`}
          onClick={() => onChange(o.value)}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
