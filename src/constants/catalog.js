import {
  House, Timer, Bookmark, CalendarDays, Users, ScrollText, Landmark, Pyramid,
  Palette, Drama, Trophy, Map, Sparkles, Scale,
} from 'lucide-react';

// Secciones de la app: título, icono, descripción y tema del simulacro asociado.
export const SECTIONS = {
  inicio: { title: 'Inicio', icon: House },
  simulacro: { title: 'Simulacro de examen', short: 'Simulacro', icon: Timer },
  repaso: { title: 'Mi repaso', icon: Bookmark },
  hechos: {
    title: 'Hechos históricos', icon: CalendarDays, tema: 'historia', unit: ['hecho', 'hechos'],
    desc: 'Los acontecimientos que formaron la nación, en orden cronológico.',
  },
  personalidades: {
    title: 'Personalidades', icon: Users, tema: 'historia', unit: ['personaje', 'personajes'],
    desc: 'Quién hizo qué, cuándo y cómo se le recuerda.',
  },
  tratados: {
    title: 'Tratados y documentos', icon: ScrollText, tema: 'historia', unit: ['documento', 'documentos'],
    desc: 'Planes, tratados, leyes y constituciones que definieron al país.',
  },
  presidentes: {
    title: 'Presidentes', icon: Landmark, tema: 'historia', unit: ['presidente', 'presidentes'],
    desc: 'Quién gobernó, en qué periodo y por qué se le recuerda.',
  },
  'culturas-pre': {
    title: 'Culturas prehispánicas', icon: Pyramid, tema: 'historia', unit: ['cultura', 'culturas'],
    desc: 'Las civilizaciones de Mesoamérica: dónde vivieron, sus dioses y lo que aportaron.',
  },
  obras: {
    title: 'Arte y literatura', icon: Palette, tema: 'cultura', unit: ['obra', 'obras'],
    desc: 'Libros, murales, canciones y edificios que todo examen menciona.',
  },
  cultura: {
    title: 'Cultura y tradiciones', icon: Drama, tema: 'cultura',
    desc: 'Gastronomía, fiestas, lenguas y patrimonio inmaterial.',
  },
  deportes: {
    title: 'Deportes y ciencia', icon: Trophy, tema: 'cultura', unit: ['deportista', 'deportistas'],
    desc: 'Figuras del deporte mexicano y aportaciones científicas.',
  },
  lugares: {
    title: 'Lugares y mapa', icon: Map, tema: 'geografia', unit: ['lugar', 'lugares'],
    desc: 'Sitios arqueológicos, ciudades, monumentos y paisajes en el mapa.',
  },
  'pueblos-magicos': {
    title: 'Pueblos Mágicos', icon: Sparkles, tema: 'geografia', unit: ['pueblo', 'pueblos'],
    desc: 'Localidades reconocidas por la Secretaría de Turismo.',
  },
  civismo: {
    title: 'Gobierno y Constitución', icon: Scale, tema: 'civismo',
    desc: 'Símbolos patrios, poderes de la Unión, artículos clave y derechos.',
  },
};

export const NAV_GROUPS = [
  { group: 'Practicar', items: ['inicio', 'simulacro', 'repaso'] },
  { group: 'Historia', items: ['hechos', 'personalidades', 'tratados', 'presidentes', 'culturas-pre'] },
  { group: 'Cultura', items: ['obras', 'cultura', 'deportes'] },
  { group: 'Territorio y gobierno', items: ['lugares', 'pueblos-magicos', 'civismo'] },
];

// Temas del simulador
export const TEMAS = [
  { value: 'historia', label: 'Historia' },
  { value: 'cultura', label: 'Cultura y arte' },
  { value: 'geografia', label: 'Geografía' },
  { value: 'civismo', label: 'Civismo' },
];

// Épocas de la historia de México, en orden. Cada una tiene un pigmento propio
// que se usa igual en toda la app (franja de épocas, etiquetas, fechas).
export const ERA_ORDER = ['prehispanico', 'colonial', 'independencia', 'reforma', 'porfiriato', 'revolucion', 'moderno'];

const AZUL_MAYA = '#1F6F94';
const OCRE = '#8C5A0A';
const INSURGENTE = '#2E7D4F';
const ANIL = '#3949A0';
const PIZARRA = '#5A6372';
const GRANA = '#B3261E';
const ROSA = '#C2185B';
const JADE = '#16806F';
const CEMPASUCHIL = '#B8560B';
const VIOLETA = '#7B3FA0';
const OLIVO = '#5B6B1A';
const CIRUELA = '#8E3B6B';
const SIENA = '#9A4E25';
const OBSIDIANA = '#2B2F36';

// Todas las categorías de los datos: etiqueta legible y color.
export const CATS = {
  // épocas
  prehispanico: { label: 'Prehispánico', color: AZUL_MAYA },
  colonial: { label: 'Colonial', color: OCRE },
  independencia: { label: 'Independencia', color: INSURGENTE },
  reforma: { label: 'Reforma', color: ANIL },
  porfiriato: { label: 'Porfiriato', color: PIZARRA },
  revolucion: { label: 'Revolución', color: GRANA },
  moderno: { label: 'Moderno', color: ROSA },
  // culturas usadas como categoría de hechos
  maya: { label: 'Maya', color: AZUL_MAYA },
  olmeca: { label: 'Olmeca', color: AZUL_MAYA },
  azteca: { label: 'Azteca', color: AZUL_MAYA },
  zapoteca: { label: 'Zapoteca', color: AZUL_MAYA },
  // ámbitos
  literatura: { label: 'Literatura', color: JADE },
  arte: { label: 'Arte', color: CEMPASUCHIL },
  pintura: { label: 'Pintura y mural', color: CEMPASUCHIL },
  musica: { label: 'Música', color: VIOLETA },
  ciencia: { label: 'Ciencia', color: OLIVO },
  diplomacia: { label: 'Diplomacia', color: CIRUELA },
  deporte: { label: 'Deporte', color: SIENA },
  cine: { label: 'Cine', color: OBSIDIANA },
  arquitectura: { label: 'Arquitectura', color: PIZARRA },
  artesania: { label: 'Artesanía', color: OCRE },
  // documentos
  tratado: { label: 'Tratado', color: ANIL },
  constitucion: { label: 'Constitución', color: INSURGENTE },
  plan: { label: 'Plan', color: GRANA },
  ley: { label: 'Ley', color: OCRE },
  // lugares
  arqueologico: { label: 'Arqueológico', color: AZUL_MAYA },
  historico: { label: 'Histórico', color: GRANA },
  cultural: { label: 'Cultural', color: ROSA },
  capital: { label: 'Capital', color: OBSIDIANA },
  natural: { label: 'Natural', color: JADE },
  museo: { label: 'Museo', color: VIOLETA },
  monumento: { label: 'Monumento', color: ANIL },
  // presidentes
  'siglo-xix': { label: 'Siglo XIX', color: ANIL },
  pri: { label: 'Era PRI', color: INSURGENTE },
  // regiones
  norte: { label: 'Norte', color: OCRE },
  noreste: { label: 'Noreste', color: SIENA },
  occidente: { label: 'Occidente', color: CEMPASUCHIL },
  centro: { label: 'Centro', color: INSURGENTE },
  golfo: { label: 'Golfo', color: AZUL_MAYA },
  sur: { label: 'Sur', color: VIOLETA },
  sureste: { label: 'Sureste', color: JADE },
  // deportes
  futbol: { label: 'Fútbol', color: SIENA },
  boxeo: { label: 'Boxeo', color: SIENA },
  'lucha-libre': { label: 'Lucha libre', color: SIENA },
  beisbol: { label: 'Béisbol', color: SIENA },
  atletismo: { label: 'Atletismo', color: SIENA },
  natacion: { label: 'Natación', color: SIENA },
  clavados: { label: 'Clavados', color: SIENA },
  taekwondo: { label: 'Taekwondo', color: SIENA },
  tenis: { label: 'Tenis', color: SIENA },
  automovilismo: { label: 'Automovilismo', color: SIENA },
  raquetbol: { label: 'Raquetbol', color: SIENA },
  gimnasia: { label: 'Gimnasia', color: SIENA },
  golf: { label: 'Golf', color: SIENA },
  ciclismo: { label: 'Ciclismo', color: SIENA },
  patinaje: { label: 'Patinaje', color: SIENA },
  halterofilia: { label: 'Halterofilia', color: SIENA },
  otro: { label: 'Otro', color: PIZARRA },
};

export const catLabel = (k) => CATS[k]?.label || (k ? k.charAt(0).toUpperCase() + k.slice(1) : '');
export const catColor = (k) => CATS[k]?.color || PIZARRA;

// Los hechos usan culturas (maya, azteca…) como categoría: para filtrar cuentan como prehispánico.
export const eraOf = (cat) => (['maya', 'olmeca', 'azteca', 'zapoteca'].includes(cat) ? 'prehispanico' : cat);

// En deportistas hay dos claves para lo mismo.
export const deporteOf = (d) => (d === 'lucha' ? 'lucha-libre' : d);

export const REGION_ORDER = ['norte', 'noreste', 'occidente', 'centro', 'golfo', 'sur', 'sureste'];
export const PRES_ERA_ORDER = ['siglo-xix', 'revolucion', 'pri', 'moderno'];

// Las 32 entidades federativas (para opciones del simulador y filtros por estado).
export const ESTADOS = [
  'Aguascalientes', 'Baja California', 'Baja California Sur', 'Campeche', 'Chiapas', 'Chihuahua',
  'Ciudad de México', 'Coahuila', 'Colima', 'Durango', 'Estado de México', 'Guanajuato', 'Guerrero',
  'Hidalgo', 'Jalisco', 'Michoacán', 'Morelos', 'Nayarit', 'Nuevo León', 'Oaxaca', 'Puebla',
  'Querétaro', 'Quintana Roo', 'San Luis Potosí', 'Sinaloa', 'Sonora', 'Tabasco', 'Tamaulipas',
  'Tlaxcala', 'Veracruz', 'Yucatán', 'Zacatecas',
];

// Separa "Chihuahua, Coahuila, Tamaulipas" o "México/Puebla/Morelos" en estados sueltos.
export function splitEstados(s) {
  return String(s)
    .split(/\s*(?:,|\/|\sy\s)\s*/)
    .map((x) => x.trim())
    .filter(Boolean)
    .map((x) => (x === 'México' ? 'Estado de México' : x === 'CDMX' ? 'Ciudad de México' : x));
}
