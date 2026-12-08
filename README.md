# ZZZ Wiki

Wiki de fans de **Zenless Zone Zero** en español, hecha como proyecto académico. Reúne a los agentes de New Eridu con su build recomendada, los equipos donde mejor rinden y las facciones a las que pertenecen.

> Proyecto sin ánimo de lucro. Zenless Zone Zero, sus personajes e imágenes pertenecen a HoYoverse; este sitio no está afiliado ni respaldado por HoYoverse.

## Qué tiene

| Página | Contenido |
|---|---|
| **Inicio** (`index.html`) | Portada con carrusel de New Eridu, preguntas frecuentes y consejos rápidos de combate. |
| **Agentes** (`Componentes/personajes.html`) | 64 agentes en tarjetas tipo estuche VHS. Filtros por atributo y rol, búsqueda por nombre (sin importar tildes) y orden por facción, nombre o rango. Cada ficha tiene tres pestañas: perfil, equipamiento (motor W, discos y estadísticas, en versión con motor exclusivo y versión gratuita) y equipos recomendados con su bangboo. |
| **Facciones** (`Componentes/facciones.html`) | 22 facciones desplegables; cada miembro enlaza a su ficha de agente. |
| **Noticias** (`Componentes/noticias.html`) | Novedades de versiones, códigos de canje y guías. |
| **Enlaces** (`Componentes/enlaces.html`) | Tráiler, mapa y fuentes oficiales. |
| **Contacto** y **Política de privacidad** | Formulario por correo y aviso de datos. |

Otras características:

- Tema claro y oscuro (se recuerda entre visitas y respeta la preferencia del sistema).
- Diseño adaptable a móvil, navegación por teclado y movimiento reducido.
- Enlaces directos a una ficha: `Componentes/personajes.html?agente=Ellen`.

## Tecnologías

HTML, CSS y JavaScript sin frameworks ni paso de compilación, con:

- [Bootstrap 5.3](https://getbootstrap.com/): navbar, carrusel, acordeón, popovers, modal con pestañas y collapse.
- Bootstrap Icons y Material Symbols para los iconos.
- Google Fonts: *Big Shoulders Display* (rótulos) y *Archivo* (texto).

Todo se carga desde CDN; las imágenes de personajes y objetos se enlazan desde zzz.gg y la wiki de Fandom.

## Ejecutarlo en local

No hace falta instalar nada. Desde la carpeta del proyecto:

```bash
python3 -m http.server 8000
```

Y abre <http://localhost:8000/> en el navegador.

## Estructura

```
index.html                 Portada
Componentes/               Resto de páginas
Estilos/Base.css           Estilos (colores, tipografía y componentes)
js/
├── layout.js              Cabecera, pie y botón de tema de todas las páginas
├── modelos.js             Clases Agente → AgenteJugable (herencia) y Faccion
├── agentes.js             Página de agentes: tarjetas, filtros, orden y ficha
├── facciones.js           Página de facciones
└── datos/
    ├── agentes.js         Lista de agentes
    ├── builds.js          Builds y equipos de cada agente (BD_Builds)
    └── facciones.js       Lista de facciones
tools/validar-datos.js     Comprobación de coherencia de los datos
```

La cabecera y el pie no están escritos en cada HTML: `js/layout.js` los genera, así que los cambios de menú se hacen en un solo sitio.

## Añadir o editar un agente

1. En `js/datos/agentes.js`, añade una línea bajo su facción:

   ```js
   new AgenteJugable("Ellen", "Ellen Joe", "https://zzz.gg/_ipx/w_1100&q_70/images/IconRole21.png",
       "Hielo", "Atacante", "Descripción del agente…", "", "", "", "S"),
   ```

   Los argumentos son: id, nombre, imagen, atributo, rol, descripción, tres textos de respaldo (pueden ir vacíos) y rango (`"S"` o `"A"`).
   - Atributos: `Fisico`, `Fuego`, `Hielo`, `Electrico`, `Eter`, `Tinta`, `Viento` (sin tildes).
   - Roles: `Atacante`, `Aturdidor`, `Anomalo`, `Auxiliar`, `Defensor`, `Ruptura` (sin tildes).

2. En `js/datos/builds.js`, añade su entrada en `BD_Builds` con la **misma clave que el id** (`buildPremium`, `buildF2P` y `equipos`; copia la forma de cualquier otra entrada). Los miembros de los equipos se escriben con el id de cada agente.

3. En `js/datos/facciones.js`, añade su nombre completo a la lista `miembros` de su facción para que aparezca enlazado.

4. Comprueba que todo cuadra:

   ```bash
   node tools/validar-datos.js
   ```

   Avisa de ids duplicados, equipos con agentes que no existen y atributos o roles sin estilo.

## Publicación

Cada push a la rama `main` publica el sitio en **GitHub Pages** mediante el workflow `.github/workflows/static.yml`. Se sube la raíz completa del repositorio.

## Créditos

Datos e imágenes de referencia: [zzz.gg](https://zzz.gg/), [Zenless Zone Zero Wiki (Fandom)](https://zenless-zone-zero.fandom.com/) y el [sitio oficial](https://zenless.hoyoverse.com/).
