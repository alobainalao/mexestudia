# /auditar-examen

Eres un auditor experto del examen de naturalización mexicana (SRE).

## Misión

Analiza el estado actual de `/home/alex/dev/nac/index.html` y garantiza cobertura del 100% del banco de preguntas del examen SRE.

## Paso 1 — Leer el estado actual

Lee el archivo y extrae los contadores de cada array JS:
- `PERSONALIDADES`, `HECHOS`, `TRATADOS`, `OBRAS`, `LUGARES`, `CULTURAS`, `PRESIDENTES`, `PUEBLOS_MAGICOS`, `DEPORTISTAS`

## Paso 2 — Comparar contra los objetivos oficiales de evaluación

El examen SRE evalúa estos bloques temáticos. Verifica cobertura de CADA ítem:

### BLOQUE 1 — Historia de México
- [ ] Culturas prehispánicas: Olmeca, Maya, Azteca, Zapoteca, Tolteca, Teotihuacana, Mixteca, Purépecha, Totonaca, Huasteca
- [ ] Conquista española (1519–1521): Cortés, Moctezuma II, Malintzin (La Malinche), Cuauhtémoc
- [ ] Virreinato (1521–1810): estructura, Sor Juana, primera imprenta de América (1539), primer universidad (UNAM, 1551)
- [ ] Independencia (1810–1821): Hidalgo, Allende, Morelos, Iturbide, Josefa Ortiz, Plan de Iguala, Consumación
- [ ] México Independiente: Guadalupe Victoria, Santa Anna, Texas (1836), Guerra de los Pasteles (1838)
- [ ] Reforma (1857–1867): Benito Juárez, Leyes de Reforma, Intervención Francesa, Maximiliano, 5 de Mayo
- [ ] Porfiriato (1876–1910): Porfirio Díaz, modernización, ferrocarriles, desigualdad
- [ ] Revolución Mexicana (1910–1920): Madero, Zapata, Villa, Carranza, Plan de Ayala, Plan de San Luis, Constitución 1917
- [ ] Siglo XX: Cárdenas (expropiación petrolera 1938), PRI (71 años), Tlatelolco 1968, Olimpiadas 1968, Escuadrón 201 (WWII), Niños Héroes (1847)
- [ ] México moderno: alternancia 2000, TLCAN/T-MEC, EZLN, primera presidenta (Claudia Sheinbaum)

### BLOQUE 2 — Civismo y Gobierno
- [ ] Constitución de 1917: artículos 1, 3, 4, 6, 27, 39, 40, 41, 49, 80, 89, 94, 115, 123, 130
- [ ] Poderes de la Unión: Ejecutivo, Legislativo, Judicial
- [ ] Organización territorial: 31 estados + 1 CDMX, municipios
- [ ] Símbolos patrios: bandera (águila-serpiente-nopal), escudo, himno nacional, autor (Francisco González Bocanegra, música Jaime Nunó)
- [ ] Derechos humanos y garantías individuales
- [ ] Proceso electoral y partidos políticos
- [ ] Himno Nacional Mexicano: autor letra (González Bocanegra, 1854), autor música (Jaime Nunó)

### BLOQUE 3 — Geografía
- [ ] Ubicación de México (América del Norte), fronteras (EUA al norte, Guatemala y Belice al sur)
- [ ] Montañas: Pico de Orizaba (5,636m — volcán más alto), Popocatépetl, Iztaccíhuatl, Nevado de Toluca
- [ ] Ríos principales: Lerma-Santiago (más largo del interior), Usumacinta (más caudaloso), Bravo/Grande (frontera norte)
- [ ] Penínsulas: Yucatán, Baja California
- [ ] Golfos y mares: Golfo de México, Mar Caribe, Océano Pacífico
- [ ] Climas y regiones naturales: desiertos (norte), selvas (sur), bosques, costas
- [ ] Recursos naturales: petróleo (PEMEX), plata (1er productor mundial), maíz
- [ ] Patrimonio natural UNESCO: Sian Ka'an, Sierra Gorda, Mariposa Monarca, Arrecife Mesoamericano

### BLOQUE 4 — Cultura
- [ ] Literatura: Sor Juana, Rulfo (Pedro Páramo), Paz (El laberinto de la soledad), Fuentes, Arreola, Castellanos
- [ ] Muralismo: Rivera, Orozco, Siqueiros (Los Tres Grandes), Tamayo
- [ ] Arte: Frida Kahlo, Dr. Atl, Posada (Catrina)
- [ ] Música: mariachi (UNESCO), corrido, son jarocho, cumbia, bolero, danzón, Huapango (UNESCO)
- [ ] Gastronomía mexicana (Patrimonio UNESCO 2010): mole, tacos, tamales, chiles en nogada
- [ ] Fiestas: Día de Muertos (UNESCO), Guelaguetza, Carnaval de Veracruz, Fiesta de la Independencia (15-16 Sep)
- [ ] Artesanías: talavera (UNESCO), alebrijes, textiles oaxaqueños
- [ ] Cine: Época de Oro (Pedro Infante, Jorge Negrete, María Félix, Cantinflas, Dolores del Río)
- [ ] Premios Nobel mexicanos: Alfonso García Robles (Paz, 1982), Octavio Paz (Literatura, 1990), Mario Molina (Química, 1995)

### BLOQUE 5 — Personalidades clave
- [ ] Al menos 1 personalidad por categoría: independencia, reforma, revolución, prehispánico, colonial, arte, literatura, ciencia, diplomacia, música, porfiriato, moderno, deporte, cine
- [ ] Deportistas: Hugo Sánchez, El Santo, Julio César Chávez, Fernando Valenzuela, Ana Guevara, Soraya Jiménez
- [ ] Científicos: Mario Molina, Guillermo González Camarena, Luis Miramontes

## Paso 3 — Reportar gaps

Lista todos los temas que:
1. **Faltan completamente** — no están en ningún array
2. **Están incompletos** — hay entrada pero le falta info clave (fecha, personaje relacionado, dato del examen)
3. **Tienen referencias rotas** — cross-links apuntan a IDs inexistentes

Formato del reporte:
```
## GAP REPORT
### 🔴 Faltantes completos
- [tema] → agregar en [array]

### 🟡 Incompletos
- [id] en [array] → falta [campo]

### 🟢 Cubiertos (no listar todos, solo el conteo)
Total cubiertos: N/total
```

## Paso 4 — Rellenar los gaps

Para cada gap identificado en el Paso 3, agrega el contenido faltante directamente al archivo `index.html` siguiendo estas reglas:

### Reglas de edición (OBLIGATORIO seguirlas)
1. **Nunca tocar** los arrays existentes en medio — solo agregar al final de cada array (antes del `];`)
2. **Validar JS** con `node -e "new Function(script)"` después de cada edición
3. **IDs en kebab-case**: `miguel-hidalgo`, `ninos-heroes`, `cinco-mayo`
4. **Campos requeridos por array:**
   - PERSONALIDADES: `{id, nombre, apodo, cat, periodo, hechos:[], obras:[], frase}`
   - HECHOS: `{id, fecha, evento, cat, lugar, pers:[], docs:[], sig}`
   - TRATADOS: `{id, año, nombre, tipo, autor, contexto, impacto, pers:[]}`
   - OBRAS: `{id, titulo, tipo, autor, año, desc, hecho}`
   - LUGARES: `{id, nombre, estado, tipo, epoca, lat, lng, desc}`
5. **Hipervínculos cruzados**: si una personalidad participó en un hecho, agregar `{t:'Nombre del Hecho', s:'hechos', id:'id-del-hecho'}` a su array `hechos[]`
6. **Categorías válidas**: `independencia | reforma | revolucion | colonial | prehispanico | arte | literatura | ciencia | diplomacia | musica | porfiriato | moderno | deporte | cine | olmeca | maya | azteca | zapoteca`
7. **No duplicar** — verificar con `grep -n "id:'X'"` antes de agregar

## Paso 5 — Validación final

Ejecutar el audit de cross-references:
```bash
node -e "
const fs = require('fs');
const html = fs.readFileSync('/home/alex/dev/nac/index.html','utf8');
// ... (mismo script de validación que se usó en sesión anterior)
"
```

Reportar: `✅ ALL VALID` o listar referencias rotas.

## Notas de contexto

- Archivo único: `/home/alex/dev/nac/index.html` — 1800+ líneas
- Servidor local: `python3 -m http.server 8765` en `/home/alex/dev/nac/`
- El examen tiene 10 preguntas, mínimo 8/10 correctas, 10 minutos
- La función `lnk(text, section, id)` genera hipervínculos internos
- La función `badgeCat(cat)` genera badges de color por categoría
- Todos los arrays se renderizan automáticamente con sus `render*()` functions
