# MexEstudia — Preparación Examen de Naturalización (SRE)

App React (Vite) para estudiar el examen de historia y cultura de México. Migrada desde
un `index.html` monolítico a una estructura modular por componentes, conservando el mismo
diseño, los 1001 datos del banco, la navegación con enlaces cruzados, el resaltado de filas
y el mapa interactivo.

## Requisitos
- Node.js 18+ y npm.

## Comandos
```bash
npm install      # instalar dependencias
npm run dev      # servidor de desarrollo (HMR)  -> http://localhost:5173
npm run build    # build de producción -> dist/
npm run preview  # sirve el build de dist/       -> http://localhost:4173
```
El build es estático: `dist/` se puede servir con cualquier servidor (p. ej.
`python3 -m http.server` dentro de `dist/`).

## Estructura
```
src/
├── main.jsx · App.jsx · index.css      # entry, layout y estilos globales
├── data/                               # 9 arrays del banco + staticHtml.js (bloques estáticos)
├── constants/maps.js                   # títulos, navegación y mapas de color/etiqueta
├── context/NavContext.jsx              # sección activa, búsqueda, navigate(), focusLugar()
├── hooks/useHighlight.js               # resalta la fila destino tras navegar
├── components/                         # Sidebar, Topbar, Badge, InternalLink, FilterBar,
│                                       #   RawHtml (HTML estático + nav delegada), MapaLugares (Leaflet)
└── sections/                           # 12 secciones (Inicio, Personalidades, Hechos, …)
```

## Notas de arquitectura
- **Datos** separados en `src/data/*.js` (`export const …`). Total: 1001 entradas.
- **Navegación** por contexto (sin router): las tabs, los enlaces cruzados (`InternalLink`),
  el resaltado (`useHighlight`) y el foco del mapa (`focusLugar`) replican el comportamiento
  del monolito original.
- **Secciones estáticas** (Civismo, Cultura, timeline de Inicio, ciencia de Deportes, etc.)
  se renderizan desde HTML extraído (`src/data/staticHtml.js`) vía `RawHtml`, que delega la
  navegación a través de atributos `data-nav-*`.
- **Mapa** con Leaflet directo en `MapaLugares.jsx` (marcadores SVG por tipo, filtros
  tipo/estado compartidos con la tabla, popups con enlace a la tabla).

El monolito original se conserva en `legacy/index.original.html` como referencia.
