import { catColor, catLabel } from '../constants/catalog.js';

// Botones de filtro con conteo. options: [{value, count}] o '|' para separar grupos.
export default function FilterChips({ options, value, onChange, total, allLabel = 'Todas', label }) {
  return (
    <div className="chips" role="group" aria-label={label}>
      <button type="button" className="chip" aria-pressed={value === 'all'} onClick={() => onChange('all')}>
        {allLabel} <span className="chip-n">{total}</span>
      </button>
      {options.map((o, i) =>
        o === '|' ? <span key={`sep-${i}`} className="chips-sep" aria-hidden="true" /> : (
          <button
            key={o.value}
            type="button"
            className="chip"
            aria-pressed={value === o.value}
            style={{ '--c': catColor(o.value) }}
            onClick={() => onChange(value === o.value ? 'all' : o.value)}
          >
            <span className="chip-dot" aria-hidden="true" />
            {o.label || catLabel(o.value)} <span className="chip-n">{o.count}</span>
          </button>
        ),
      )}
    </div>
  );
}
