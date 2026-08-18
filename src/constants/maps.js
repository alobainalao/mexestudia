// Títulos por sección (topbar)
export const SECTION_TITLES = {
  inicio: 'Panel de Estudio',
  personalidades: 'Personalidades Históricas',
  hechos: 'Hechos Históricos',
  tratados: 'Tratados y Documentos',
  obras: 'Arte y Literatura',
  lugares: 'Lugares Importantes',
  civismo: 'Gobierno y Constitución',
  cultura: 'Cultura y Tradiciones',
  'culturas-pre': 'Culturas Prehispánicas',
  presidentes: 'Presidentes de México',
  'pueblos-magicos': 'Pueblos Mágicos de México',
  deportes: 'Deportes y Ciencia',
};

// Navegación del sidebar (agrupada)
export const NAV_GROUPS = [
  {
    group: 'Estudio',
    items: [
      { section: 'inicio', ic: '🏠', label: 'Inicio' },
      { section: 'personalidades', ic: '👤', label: 'Personalidades' },
      { section: 'hechos', ic: '📅', label: 'Hechos Históricos' },
      { section: 'tratados', ic: '📜', label: 'Tratados y Docs' },
      { section: 'obras', ic: '🎨', label: 'Arte y Literatura' },
    ],
  },
  {
    group: 'Territorio',
    items: [{ section: 'lugares', ic: '🗺️', label: 'Lugares Importantes' }],
  },
  {
    group: 'Civismo',
    items: [
      { section: 'civismo', ic: '⚖️', label: 'Gobierno y Constitución' },
      { section: 'presidentes', ic: '👑', label: 'Presidentes de México' },
      { section: 'cultura', ic: '🎭', label: 'Cultura y Tradiciones' },
    ],
  },
  {
    group: 'Explorar',
    items: [
      { section: 'culturas-pre', ic: '🏺', label: 'Culturas Prehispánicas' },
      { section: 'pueblos-magicos', ic: '✨', label: 'Pueblos Mágicos' },
      { section: 'deportes', ic: '🏆', label: 'Deportes y Ciencia' },
    ],
  },
];

// Mapa (marcadores por tipo de lugar)
export const MARKER_COLORS = {
  arqueologico: '#8e44ad',
  historico: '#27ae60',
  cultural: '#e67e22',
  capital: '#e74c3c',
  natural: '#16a085',
};

// Deportistas
export const DEP_COLORS = { futbol: '#27ae60', boxeo: '#e74c3c', lucha: '#8e44ad', atletismo: '#2980b9', beisbol: '#f39c12', otro: '#16a085' };
export const DEP_LABELS = { futbol: 'Fútbol', boxeo: 'Boxeo', lucha: 'Lucha Libre', atletismo: 'Atletismo/Olímpico', beisbol: 'Béisbol', otro: 'Otro' };

// Pueblos mágicos (región)
export const REGION_COLORS = { norte: '#e67e22', centro: '#27ae60', sur: '#8e44ad', sureste: '#2980b9' };

// Presidentes (era)
export const ERA_COLORS = { 'siglo-xix': '#8e44ad', revolucion: '#e74c3c', pri: '#27ae60', moderno: '#2980b9' };
export const ERA_LABELS = { 'siglo-xix': 'Siglo XIX', revolucion: 'Revolución', pri: 'Era PRI', moderno: 'Moderno' };
