import { Timer } from 'lucide-react';
import { SECTIONS } from '../constants/catalog.js';
import { hrefFor } from '../context/NavContext.jsx';

export default function SectionHeader({ section, title, desc, children }) {
  const meta = SECTIONS[section];
  return (
    <header className="sec-head">
      <div className="sec-head-text">
        <h1>{title || meta.title}</h1>
        <p>{desc || meta.desc}</p>
      </div>
      <div className="sec-head-actions">
        {children}
        {meta.tema && (
          <a className="btn btn-quiet" href={hrefFor('simulacro', null, { tema: meta.tema })}>
            <Timer size={16} aria-hidden="true" /> Practicar este tema
          </a>
        )}
      </div>
    </header>
  );
}
