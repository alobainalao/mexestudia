import RawHtml from '../components/RawHtml.jsx';
import { CIVISMO_BODY } from '../data/staticHtml.js';

export default function Civismo() {
  return (
    <div id="sec-civismo" className="section active">
      <div className="sec-title">Gobierno, Constitución y Civismo</div>
      <div className="sec-sub">Todo lo que necesitas saber sobre la estructura política y derechos en México</div>
      <RawHtml html={CIVISMO_BODY} />
    </div>
  );
}
