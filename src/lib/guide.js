// Las guías de texto (Gobierno, Cultura y los bloques informativos de otras secciones)
// vienen como HTML. Aquí se limpian y se indexan por tarjeta para la búsqueda global.
import { CIVISMO_BODY, CULTURA_BODY, CULTURAS_PRE_EXTRA, DEPORTES_SCIENCE, PUEBLOS_INFO } from '../data/staticHtml.js';
import { norm } from './text.js';

const EMOJI = /[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}\u{FE0F}\u{200D}]/gu;

// Quita los emojis decorativos y las viñetas escritas a mano ("▸ ").
export const cleanGuideHtml = (html) => html.replace(EMOJI, '').replace(/▸\s*/g, '');

export const GUIDES = {
  civismo: [CIVISMO_BODY],
  cultura: [CULTURA_BODY],
  'culturas-pre': [CULTURAS_PRE_EXTRA],
  deportes: [DEPORTES_SCIENCE],
  'pueblos-magicos': [PUEBLOS_INFO],
};

const HEADINGS = 'h3, h4, .cult-card-hd';
const text = (el) => el.textContent.replace(/\s+/g, ' ').trim();

let INDEX = null;
export function guideIndex() {
  if (INDEX) return INDEX;
  INDEX = [];
  const parser = new DOMParser();
  for (const [section, blocks] of Object.entries(GUIDES)) {
    for (const html of blocks) {
      const doc = parser.parseFromString(`<div>${cleanGuideHtml(html)}</div>`, 'text/html');
      doc.querySelectorAll('.info-card, .cult-card, .simbolo-row, .table-wrap').forEach((card) => {
        const h = card.querySelector(HEADINGS);
        if (!h) return;
        const ancla = text(h);
        const items = card.querySelectorAll('li, p, tbody tr');
        const parts = items.length ? [...items].map(text) : [text(card)];
        parts.filter((t) => t && t !== ancla).forEach((t) => {
          INDEX.push({ section, ancla, title: t.length > 110 ? `${t.slice(0, 107)}…` : t, sub: ancla, hay: norm(`${ancla} ${t}`) });
        });
      });
    }
  }
  return INDEX;
}
