import { useNav } from '../context/NavContext.jsx';

// Equivalente a lnk(text, section, id): enlace interno que navega y resalta.
export default function InternalLink({ section, id, children }) {
  const { navigate } = useNav();
  return (
    <span className="lnk" onClick={() => navigate(section, id)}>
      {children}
    </span>
  );
}
