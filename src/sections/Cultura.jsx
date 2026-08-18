import RawHtml from '../components/RawHtml.jsx';
import { CULTURA_BODY } from '../data/staticHtml.js';

export default function Cultura() {
  return (
    <div id="sec-cultura" className="section active">
      <div className="sec-title">Cultura, Tradiciones y Gastronomía</div>
      <div className="sec-sub">El patrimonio cultural inmaterial y culinario de México</div>
      <RawHtml html={CULTURA_BODY} />
    </div>
  );
}
