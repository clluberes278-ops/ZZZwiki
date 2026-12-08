# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Resumen

Wiki de fans de Zenless Zone Zero en español (proyecto académico). Es un sitio estático: HTML + CSS + JavaScript sin frameworks, con Bootstrap 5.3.3, Bootstrap Icons, Google Fonts (Orbitron, Rajdhani) y Material Symbols cargados por CDN. No hay paso de build, gestor de paquetes, linter ni tests. El usuario escribe en español; todo el texto de la UI, los identificadores y los valores de datos también están en español.

## Comandos

```bash
python3 -m http.server 8000        # servir el sitio en http://localhost:8000/
node tools/validar-datos.js        # comprobar la coherencia de los datos de agentes/builds
```

`tools/validar-datos.js` carga `js/equipos_buils.js` y `js/personajes.js` en Node y verifica: ids de agente duplicados, claves de `BD_Builds` y miembros de equipos que no coinciden con un id de agente, y atributos/roles que no tienen botón de filtro en `personajes.html` ni estilo en `Base.css`. Sale con código 1 si hay problemas. Ejecútalo después de tocar cualquier dato de agentes.

## Despliegue

`.github/workflows/static.yml` publica **toda la raíz del repo** en GitHub Pages en cada push a `main`. Todo lo que se suba queda público.

## Estructura de páginas

- `index.html` es la portada; las demás páginas están en `Componentes/` y usan rutas con `../` (`../Estilos/Base.css`, `../js/...`).
- No hay plantillas: la barra de navegación, el botón de tema (`#themeToggleBtn`), el `<head>` y el pie están copiados en los 7 HTML. Un cambio ahí se hace en todos los archivos.
- Solo `personajes.html` y `facciones.html` tienen contenido generado por JS. `noticias.html`, `enlaces.html`, `contacto.html` y `politica.html` son HTML estático (más `theme.js`).
- `Estilos/Base.css` es la única hoja propia. El modo oscuro usa el atributo `data-bs-theme` de Bootstrap en `<html>`; los ajustes oscuros se escriben como `[data-bs-theme="dark"] .clase`.

## Arquitectura JavaScript

- `js/theme.js`: en todas las páginas. Aplica el tema guardado en `localStorage['zzz-theme']` (o `prefers-color-scheme`) y conecta el botón.
- `js/equipos_buils.js`: define el global `BD_Builds`, indexado por id de agente. **Debe cargarse antes que `personajes.js`.**
- `js/personajes.js`: clases `Agente` → `AgenteJugable` (herencia) y `Faccion`, cada una con `generarCard()` que devuelve un string HTML. Los datos están en `listaAgentes` y `listaFacciones`. Al cargar, crea `BD_agentes[id]` y le adjunta `dataBuilds = BD_Builds[id]`. Un único `DOMContentLoaded` mira qué contenedor existe (`#contenedor-agentes` o `#contenedor-facciones`) y solo renderiza esa página, más los filtros, el buscador y el modal `#agenteModal` (pestañas Perfil / Mejor Equipamiento / Equipos, rellenadas con `renderBuildHTML` y `renderEquiposHTML`).

### Forma de una entrada de `BD_Builds`

```js
"IdAgente": {
    buildPremium: { wengine: {nombre, imagen}, altWengines: [{nombre, imagen}], discSet: [{nombre, piezas, imagen}],
                    mainStats: { 6: "...", 5: "...", 4: "..." }, substats: ["..."] },
    buildF2P:     { /* misma forma */ },
    equipos: [{ nombre, miembros: [{ id: "IdAgente", rol }], bangboo: {nombre, imagen}, bangbooAlt?: ["..."] }]
}
```

Si un agente no tiene entrada, el modal usa los campos de texto `buildpremium` / `buildF2P` / `sinergias` del constructor de `AgenteJugable`.

## Reglas de enlace de datos (fuente habitual de errores)

- El **id** del agente (primer argumento de `new AgenteJugable(...)`, p. ej. `"Nekomata"`, `"Ukinami Yuzuha"`) es la clave que une todo. Las claves de `BD_Builds` y cada `miembros[].id` deben coincidir exactamente; si no, el miembro aparece con imagen de relleno y el id en crudo como nombre.
- Los botones de filtro de `personajes.html` comparan con `data-valor` exacto (sin tildes) contra `atributo` y `especificacion`. Un atributo o rol nuevo necesita: botón en `#filtro-atributo` / `#filtro-rol`, color en `Agente.getColorAtributo()` y regla `.agente-imagen-wrapper[data-atributo="..."]` en `Base.css`.
- `Faccion.miembros` son textos libres (nombres mostrados), **no** ids: no están enlazados a los agentes.
- Las imágenes son URLs remotas enlazadas desde otros sitios; las tarjetas usan `onerror` con placehold.co como respaldo.

## Problemas conocidos (al crear este archivo)

`node tools/validar-datos.js` informa:
- Varios equipos en `BD_Builds` (Sunna, Nangong Yu, Grace, Yanagi, Miyabi) usan `"Yuzuha"` en vez del id `"Ukinami Yuzuha"`.
- Yixuan tiene atributo `Tinta` y rol `Ruptura`, que no tienen botón de filtro, color ni estilo CSS.
