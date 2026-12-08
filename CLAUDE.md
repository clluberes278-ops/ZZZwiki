# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Static, Spanish-language fan wiki for Zenless Zone Zero (an academic project). Plain HTML + CSS + vanilla JS with Bootstrap 5.3.3, Bootstrap Icons, Google Fonts and Material Symbols loaded from CDNs. There is no build step, package manager, linter or test suite.

## Running / deploying

- Run locally by serving the repo root with any static server, e.g. `python3 -m http.server 8000`, then open `http://localhost:8000/`. Opening the files directly also works since there are no fetches.
- Deployment: `.github/workflows/static.yml` publishes the entire repo root to GitHub Pages on every push to `main`. Anything committed at the root is publicly served.

## Structure and conventions

- `index.html` is the home page; every other page lives in `Componentes/` and therefore references assets with `../` (`../Estilos/Base.css`, `../js/...`). Keep relative paths correct when moving or adding pages.
- Each page duplicates the same navbar, theme-toggle button (`#themeToggleBtn`) and footer markup — there is no templating, so nav/footer changes must be applied to all 7 HTML files.
- `Estilos/Base.css` is the single custom stylesheet, layered over Bootstrap. Dark mode uses Bootstrap's `data-bs-theme` attribute on `<html>`.
- UI text, identifiers, and data values are in Spanish; keep that consistent.

## JavaScript architecture

- `js/theme.js` — loaded on every page. Sets `data-bs-theme` from `localStorage['zzz-theme']` (falling back to `prefers-color-scheme`) and wires the toggle button.
- `js/personajes.js` — shared by `personajes.html` and `facciones.html`. Defines classes `Agente` → `AgenteJugable` (inheritance) and `Faccion`, each with a `generarCard()` that returns an HTML string. Data lives in the arrays `listaAgentes` and `listaFacciones`. A single `DOMContentLoaded` handler checks which container exists (`#contenedor-agentes` or `#contenedor-facciones`) and renders only that page's content, plus filters/search and the agent detail modal (`#agenteModal`).
- `js/equipos_buils.js` — defines the global `BD_Builds` object (builds, W-Engines, disc sets, teams, bangboos) keyed by agent id. **It must be loaded before `personajes.js`**, which merges it into `BD_agentes[id].dataBuilds` at startup. Agents without a `BD_Builds` entry fall back to the plain-text `buildpremium` / `buildF2P` / `sinergias` constructor fields.

### Data linkage gotchas

- The agent `id` (first `AgenteJugable` constructor arg, e.g. `"Anby"`, `"Nekomata"`) is the join key: `BD_Builds` keys and team `miembros[].id` values must match it exactly, otherwise builds won't attach and team members render with a placeholder image and the raw id as name.
- Filter buttons in `personajes.html` (`data-valor`) compare by exact string against the agent's `atributo` (`Electrico`, `Eter`, `Fisico`, `Fuego`, `Hielo`) and `especificacion` (`Atacante`, `Aturdidor`, `Auxiliar`, `Anomalo`, `Defensor`) — unaccented. `Agente.getColorAtributo()` maps the same attribute strings to Bootstrap color classes.
- Images are all remote URLs (hotlinked); cards use `onerror` fallbacks to placehold.co.
