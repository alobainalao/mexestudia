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
├── main.jsx · App.jsx · index.css      # entrada, layout y sistema de diseño (tokens en :root)
├── data/                               # 9 arrays del banco, preguntas.js (preguntas de las guías),
│                                       #   eras.js (línea del tiempo) y staticHtml.js (guías en HTML)
├── constants/catalog.js                # secciones, navegación, categorías (etiqueta + color), estados
├── context/NavContext.jsx              # rutas con hash (#/seccion/id), búsqueda, menú, vistazo de ficha
├── context/StudyContext.jsx            # marcadas, errores e historial de simulacros (localStorage)
├── lib/entities.js                     # registro de fichas, relaciones cruzadas, índice de búsqueda
├── lib/quiz.js                         # generador de preguntas del simulacro a partir del banco
├── lib/guide.js · lib/text.js          # limpieza/índice de las guías HTML · normalización de texto
├── hooks/useHighlight.js               # lleva a la vista la fila de la ficha abierta
├── components/                         # Sidebar, Topbar, SearchPalette (Ctrl K), FichaDrawer,
│                                       #   ListSection (lista + filtros), MapaLugares (Leaflet), …
└── sections/                           # 14 secciones, incluidas Simulacro y Mi repaso
```

## Notas de arquitectura
- **Rutas con hash**: `#/hechos`, `#/personalidades/miguel-hidalgo` (abre la ficha),
  `#/hechos?f=reforma` (filtro), `#/simulacro?tema=civismo&modo=practica`. Funcionan el botón
  Atrás, los marcadores y los enlaces compartidos.
- **Fichas**: cualquier fila abre un panel con todos los campos y las relaciones en ambos sentidos
  (p. ej. un personaje muestra sus hechos, documentos, obras y presidencia).
- **Filtros** derivados de los datos, con conteo: ninguna categoría queda fuera de los filtros.
- **Simulacro**: 10 preguntas (3 historia, 3 cultura, 2 geografía, 2 civismo), modo examen con
  10 minutos o modo práctica con retroalimentación. Los moldes de `lib/quiz.js` descartan
  apodos repetidos, títulos que delatan la respuesta y fechas con rangos.
- **Mi repaso**: fichas marcadas y errores del simulador; cada acierto posterior resta un error.
- **Guías** (Gobierno, Cultura y bloques informativos) siguen en HTML (`staticHtml.js`); se limpian
  los emojis, se indexan para la búsqueda global y `?a=<título>` lleva a la tarjeta exacta.
- **Mapa**: Leaflet se carga solo al entrar a Lugares; marcadores por tipo y la ficha abierta se centra.

El monolito original se conserva en `legacy/index.original.html` como referencia.
