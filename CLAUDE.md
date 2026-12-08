# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Resumen

Wiki de fans de Zenless Zone Zero en español (proyecto académico). Sitio estático: HTML + CSS + JavaScript sin frameworks, con Bootstrap 5.3.3 (CSS y JS), Bootstrap Icons, Material Symbols y Google Fonts por CDN. No hay build, gestor de paquetes, linter ni tests. El usuario escribe en español; la UI, los identificadores y los datos también están en español.

Los componentes de Bootstrap que usa el sitio (carrusel, acordeón, popovers, modal con pestañas, collapse, figure, navbar, iframes `ratio`) probablemente son requisitos del enunciado del curso: no los quites al rediseñar.

## Comandos

```bash
python3 -m http.server 8000        # servir el sitio en http://localhost:8000/
node tools/validar-datos.js        # validar los datos de agentes, builds y facciones
```

`tools/validar-datos.js` carga los archivos de `js/datos/` y `js/modelos.js` en Node y falla (código 1) si un id de agente está duplicado, si una clave de `BD_Builds` o un miembro de equipo no es un id de agente, o si un atributo o rol no existe en `ATRIBUTOS`/`ROLES` o no tiene color en `Base.css`. Los avisos (miembros de facción sin ficha, agentes sin build) no hacen fallar. Ejecútalo tras tocar cualquier dato.

## Despliegue

`.github/workflows/static.yml` publica **toda la raíz del repo** en GitHub Pages en cada push a `main`.

## Estructura

- `index.html` en la raíz; las demás páginas en `Componentes/` (rutas con `../`).
- **La cabecera, el pie y el tema no están en el HTML**: cada página tiene `<div id="cabecera">` y `<div id="pie">`, y `js/layout.js` los sustituye. El script se incluye con `data-raiz` (`.` o `..`) y `data-pagina` (clave del enlace activo). Para añadir una página al menú, edita `PAGINAS` en `layout.js`.
- Cada `<head>` lleva un script en línea que aplica el tema guardado (`localStorage['zzz-theme']` o `prefers-color-scheme`) antes de pintar; `layout.js` solo gestiona el botón. El `<head>` es idéntico en todas las páginas de `Componentes/`: si cambias fuentes o CDNs, cámbialo en todas.

## JavaScript

Scripts clásicos (no módulos) que comparten globales, así que **el orden de carga importa**:

- `personajes.html`: `datos/builds.js` → `modelos.js` → `datos/agentes.js` → `agentes.js`
- `facciones.html`: `modelos.js` → `datos/agentes.js` → `datos/facciones.js` → `facciones.js`

Archivos:
- `js/modelos.js`: clases `Agente` → `AgenteJugable` (herencia) y `Faccion`, cada una con `generarCard()`; los catálogos `ATRIBUTOS` y `ROLES` (valor guardado → texto con tildes + icono de Material Symbols), y `escapar()`. Todo el HTML generado pasa por `escapar()`.
- `js/datos/agentes.js` (`listaAgentes`), `js/datos/facciones.js` (`listaFacciones`), `js/datos/builds.js` (`BD_Builds`): solo datos.
- `js/agentes.js`: crea `BD_agentes[id]`, le adjunta `dataBuilds = BD_Builds[id]`, genera los botones de filtro **a partir de `ATRIBUTOS`/`ROLES`** (solo los que usa algún agente), filtra con `hidden`, busca sin tildes y abre el modal `#agenteModal`. `personajes.html?agente=<id>` abre la ficha directamente (lo usan los enlaces de Facciones).
- `js/facciones.js`: enlaza cada miembro de facción con su agente comparando por `nombre` o `id` (sin distinguir mayúsculas); los que no coinciden se muestran sin enlace.

### Datos

- Firma: `new AgenteJugable(id, nombre, imagen, atributo, especificacion, descripcion, buildpremium, buildF2P, sinergias, rango)`; `rango` es `"S"` o `"A"` (los textos `buildpremium`/`buildF2P`/`sinergias` son respaldo y suelen ir vacíos). La facción que muestra la carta se deduce de `listaFacciones`, por eso `personajes.html` también carga `datos/facciones.js`.
- El **id** de agente (primer argumento de `new AgenteJugable(...)`) une todo: claves de `BD_Builds` y `miembros[].id` de los equipos deben coincidir exactamente.
- Valores sin tilde: atributos `Fisico, Fuego, Hielo, Electrico, Eter, Tinta, Viento`; roles `Atacante, Aturdidor, Anomalo, Auxiliar, Defensor, Ruptura`. Un atributo nuevo necesita entrada en `ATRIBUTOS` y una regla `[data-atributo="..."]` en `Base.css` (con `--attr` y `--attr-texto` legible).
- Forma de `BD_Builds[id]`: `{ buildPremium, buildF2P, equipos }`; cada build tiene `wengine {nombre, imagen}`, `altWengines[]`, `discSet[{nombre, piezas, imagen}]`, `mainStats {4,5,6}`, `substats[]`; cada equipo `{ nombre, miembros[{id, rol}], bangboo {nombre, imagen}, bangbooAlt?[] }`.
- Las imágenes son URLs remotas enlazadas; todas tienen `onerror` con una imagen de respaldo. Patrones que funcionan (zzz.gg solo sirve ciertos tamaños; los nombres antiguos `Weapon_A_07.png`/`Equip_*_01.png` dan 404):
  - Retratos: `https://zzz.gg/_ipx/w_1100&q_70/images/IconRoleNN.png`
  - Motores W: `https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_*.png`
  - Discos: `https://zzz.gg/_ipx/q_70&s_80x80/images/Suit<Nombre>.png`
  - Bangboo: `https://zzz.gg/_ipx/h_400&q_70/images/BangbooGarageRoleNN.png`
  - Fandom (`static.wikia.nocookie.net`): **sin** el sufijo `/revision/latest?cb=…`, que devuelve 404 cuando la petición lleva referer de otro sitio.
  - Para comprobar una URL como lo haría el navegador: `curl -s -o /dev/null -w '%{http_code}' -A Mozilla/5.0 -e https://example.com/ URL`.

## Diseño ("Señalética de New Eridu")

Tokens en `:root` / `[data-bs-theme="dark"]` de `Estilos/Base.css`: `--hormigon` (fondo), `--plastico` (superficies), `--tinta` (texto), `--senal` (único acento, amarillo `#FFC928`), `--linea`. El amarillo siempre lleva texto `#1A1C22` encima, nunca se usa como color de texto. Los colores de atributo (`--attr`) solo aparecen donde dan información (lomo VHS, chips, anillos de avatar). Tipos: Big Shoulders Display para rótulos (h1–h3, nombres) y Archivo para el texto. El elemento distintivo son las tarjetas de agente como estuches VHS (`.vhs`: lomo con rango, rol en vertical e icono del atributo; portada con retrato completo en `object-fit: contain`; etiqueta con nombre y facción). Los retratos de cuerpo entero nunca se recortan con `cover` salvo en avatares circulares, donde se usa `object-position` arriba para mostrar la cara; el resto del sitio es sobrio, alineado a la izquierda, sin etiquetas en mayúsculas. Los componentes de Bootstrap se adaptan sobrescribiendo sus variables `--bs-*`, no con `!important`.
