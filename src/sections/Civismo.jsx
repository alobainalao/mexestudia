import RawHtml from '../components/RawHtml.jsx';
import SectionHeader from '../components/SectionHeader.jsx';
import { CIVISMO_BODY } from '../data/staticHtml.js';

export default function Civismo() {
  return (
    <div id="sec-civismo" className="section">
      <SectionHeader section="civismo" />
      <RawHtml html={CIVISMO_BODY} />
    </div>
  );
}
