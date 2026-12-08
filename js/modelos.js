/* ============================================================
   Modelos: Agente → AgenteJugable (herencia) y Faccion.
   Cada clase sabe generar su propio HTML con generarCard().
   ============================================================ */

/* Escapa texto antes de insertarlo con innerHTML. */
function escapar(texto) {
    return String(texto ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

/* Catálogos: valor guardado en los datos → texto mostrado e icono (Material Symbols). */
const ATRIBUTOS = {
    Fisico:    { nombre: "Físico",    icono: "sports_mma" },
    Fuego:     { nombre: "Fuego",     icono: "local_fire_department" },
    Hielo:     { nombre: "Hielo",     icono: "ac_unit" },
    Electrico: { nombre: "Eléctrico", icono: "bolt" },
    Eter:      { nombre: "Éter",      icono: "auto_awesome" },
    Tinta:     { nombre: "Tinta",     icono: "ink_pen" },
};

const ROLES = {
    Atacante:  { nombre: "Atacante",  icono: "swords" },
    Aturdidor: { nombre: "Aturdidor", icono: "flare" },
    Anomalo:   { nombre: "Anómalo",   icono: "biotech" },
    Auxiliar:  { nombre: "Auxiliar",  icono: "health_and_safety" },
    Defensor:  { nombre: "Defensor",  icono: "shield" },
    Ruptura:   { nombre: "Ruptura",   icono: "heart_broken" },
};

const IMAGEN_VACIA = "https://placehold.co/300x300/1A1C22/FFC928?text=%3F";

function nombreAtributo(valor) { return ATRIBUTOS[valor]?.nombre || valor || "?"; }
function nombreRol(valor)      { return ROLES[valor]?.nombre || valor || "?"; }

// ============================================================
// CLASE AGENTE
// ============================================================
class Agente {
    constructor(id, nombre, imagen, atributo, especificacion, descripcion) {
        this.id             = id;
        this.nombre         = nombre;
        this.imagen         = imagen;
        this.atributo       = atributo;
        this.especificacion = especificacion;
        this.descripcion    = descripcion;
    }

    /* Estuche VHS: lomo con el color del atributo + portada con el retrato. */
    generarCard() {
        const atributo = escapar(this.atributo);
        return `
        <li class="agente-card" data-atributo="${atributo}">
            <button type="button" class="vhs" data-id-agente="${escapar(this.id)}"
                    aria-label="Ver ficha de ${escapar(this.nombre)}">
                <span class="vhs-lomo" aria-hidden="true">${escapar(this.nombre)}</span>
                <span class="vhs-portada">
                    <img src="${escapar(this.imagen || IMAGEN_VACIA)}" alt="" loading="lazy"
                         onerror="this.onerror=null;this.src='${IMAGEN_VACIA}'">
                </span>
                <span class="vhs-etiqueta">
                    <span class="vhs-nombre">${escapar(this.nombre)}</span>
                    <span class="vhs-datos">${escapar(nombreAtributo(this.atributo))}, ${escapar(nombreRol(this.especificacion))}</span>
                </span>
            </button>
        </li>`;
    }
}

// ============================================================
// HERENCIA - AgenteJugable extiende Agente
// ============================================================
class AgenteJugable extends Agente {
    constructor(id, nombre, imagen, atributo, especificacion, descripcion, buildpremium, buildF2P, sinergias) {
        super(id, nombre, imagen, atributo, especificacion, descripcion);
        this.buildpremium = buildpremium;
        this.buildF2P     = buildF2P;
        this.sinergias    = sinergias;
        this.dataBuilds   = null; // se rellena desde BD_Builds (js/datos/builds.js)
    }

    tieneBuilds() {
        return Boolean(this.dataBuilds);
    }
}

// ============================================================
// CLASE FACCION
// ============================================================
class Faccion {
    constructor(id, nombre, sector, imagen, color, descripcion, miembros) {
        this.id          = id;
        this.nombre      = nombre;
        this.sector      = sector;
        this.imagen      = imagen;
        this.color       = color;      // heredado del diseño anterior, ya no se usa
        this.descripcion = descripcion;
        this.miembros    = miembros;   // array de nombres mostrados
    }

    /* Fila de "pasillo": logo, nombre y sector; el detalle se despliega con un collapse de Bootstrap.
       buscarAgente(nombre) devuelve el agente si el miembro existe en la base de datos. */
    generarCard(buscarAgente) {
        const miembros = this.miembros.map(nombre => {
            const agente = buscarAgente ? buscarAgente(nombre) : null;
            if (!agente) return `<li class="miembro miembro-sin-ficha">${escapar(nombre)}</li>`;
            return `
            <li class="miembro">
                <a href="personajes.html?agente=${encodeURIComponent(agente.id)}" data-atributo="${escapar(agente.atributo)}">
                    <img src="${escapar(agente.imagen || IMAGEN_VACIA)}" alt="" loading="lazy"
                         onerror="this.onerror=null;this.src='${IMAGEN_VACIA}'">
                    ${escapar(agente.nombre)}
                </a>
            </li>`;
        }).join("");

        const idDetalle = `detalle-${escapar(this.id)}`;
        return `
        <li class="faccion">
            <button class="faccion-cabecera" type="button"
                    data-bs-toggle="collapse" data-bs-target="#${idDetalle}"
                    aria-expanded="false" aria-controls="${idDetalle}">
                <img class="faccion-logo" src="${escapar(this.imagen)}" alt="" loading="lazy"
                     onerror="this.onerror=null;this.src='${IMAGEN_VACIA}'">
                <span class="faccion-titulo">
                    <span class="faccion-nombre">${escapar(this.nombre)}</span>
                    <span class="faccion-sector">${escapar(this.sector)}</span>
                </span>
                <span class="faccion-conteo">${this.miembros.length} ${this.miembros.length === 1 ? "miembro" : "miembros"}</span>
                <span class="material-symbols-outlined faccion-chevron" aria-hidden="true">expand_more</span>
            </button>
            <div class="collapse" id="${idDetalle}">
                <div class="faccion-detalle">
                    <p>${escapar(this.descripcion)}</p>
                    <ul class="miembros">${miembros}</ul>
                </div>
            </div>
        </li>`;
    }
}
