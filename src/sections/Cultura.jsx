import RawHtml from '../components/RawHtml.jsx';
import SectionHeader from '../components/SectionHeader.jsx';
import { CULTURA_BODY } from '../data/staticHtml.js';

export default function Cultura() {
  return (
    <div id="sec-cultura" className="section">
      <SectionHeader section="cultura" />
      <RawHtml html={CULTURA_BODY} />
    </div>
  );
}
