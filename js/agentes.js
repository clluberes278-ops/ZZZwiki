/* ============================================================
   Página de Agentes: estantería, filtros, buscador y modal de ficha.
   Requiere (en este orden): datos/builds.js, modelos.js, datos/agentes.js, datos/facciones.js
   ============================================================ */

const BD_agentes = {};
listaAgentes.forEach(agente => {
    BD_agentes[agente.id] = agente;
    if (typeof BD_Builds !== "undefined" && BD_Builds[agente.id]) {
        agente.dataBuilds = BD_Builds[agente.id];
    }
});

// Facción de cada agente: los miembros de facción se guardan por nombre (o id).
const FACCION_DE = {};
if (typeof listaFacciones !== "undefined") {
    const porTexto = new Map();
    listaAgentes.forEach(a => { porTexto.set(a.nombre.toLowerCase(), a); porTexto.set(a.id.toLowerCase(), a); });
    listaFacciones.forEach(f => f.miembros.forEach(m => {
        const agente = porTexto.get(m.toLowerCase());
        if (agente && !FACCION_DE[agente.id]) FACCION_DE[agente.id] = f.nombre;
    }));
}

// ---------- Render de builds y equipos (pestañas del modal) ----------
function itemConImagen(item, tamano) {
    if (!item) return "";
    return `
    <span class="item">
        <img src="${escapar(item.imagen || IMAGEN_VACIA)}" alt="" width="${tamano}" height="${tamano}" loading="lazy"
             onerror="this.onerror=null;this.src='${IMAGEN_VACIA}'">
        <span>${escapar(item.nombre)}</span>
    </span>`;
}

function renderBuildHTML(build) {
    if (!build) return `<p class="vacio">Todavía no hay build para este agente.</p>`;

    const alternativos = (build.altWengines || []).map(w => itemConImagen(w, 36)).join("");
    const discos = (build.discSet || [])
        .map(d => itemConImagen({ nombre: `${d.nombre} (${d.piezas} piezas)`, imagen: d.imagen }, 36)).join("");
    const principales = build.mainStats
        ? Object.keys(build.mainStats).sort((a, b) => a - b)
            .map(ranura => `<li><span>Disco ${escapar(ranura)}</span>${escapar(build.mainStats[ranura])}</li>`).join("")
        : "";
    const secundarias = (build.substats || []).map(s => `<li>${escapar(s)}</li>`).join("");

    return `
    <dl class="build">
        <dt>Motor W</dt><dd>${itemConImagen(build.wengine, 48)}</dd>
        ${alternativos ? `<dt>Alternativas</dt><dd class="items">${alternativos}</dd>` : ""}
        ${discos ? `<dt>Discos</dt><dd class="items">${discos}</dd>` : ""}
        ${principales ? `<dt>Estadística principal</dt><dd><ul class="stats">${principales}</ul></dd>` : ""}
        ${secundarias ? `<dt>Prioridad de subestadísticas</dt><dd><ol class="prioridad">${secundarias}</ol></dd>` : ""}
    </dl>`;
}

function renderEquiposHTML(equipos) {
    if (!equipos || !equipos.length) return `<p class="vacio">Todavía no hay equipos para este agente.</p>`;

    return equipos.map(eq => {
        const miembros = eq.miembros.map(m => {
            const agente = BD_agentes[m.id];
            return `
            <li data-atributo="${escapar(agente?.atributo)}">
                <span class="equipo-retrato">
                    <img src="${escapar(agente?.imagen || IMAGEN_VACIA)}" alt="" loading="lazy"
                         onerror="this.onerror=null;this.src='${IMAGEN_VACIA}'">
                </span>
                <span class="equipo-nombre">${escapar(agente ? agente.nombre : m.id)}</span>
                <span class="equipo-rol">${escapar(nombreRol(m.rol))}</span>
            </li>`;
        }).join("");

        const alternativos = eq.bangbooAlt?.length
            ? `<p class="equipo-alt">Bangboo alternativos: ${eq.bangbooAlt.map(escapar).join(", ")}</p>` : "";

        return `
        <section class="equipo">
            <h4>${escapar(eq.nombre)}</h4>
            <ul class="equipo-miembros">${miembros}</ul>
            ${eq.bangboo ? `<p class="equipo-bangboo">Bangboo ${itemConImagen(eq.bangboo, 32)}</p>` : ""}
            ${alternativos}
        </section>`;
    }).join("");
}

function textoPlano(texto) {
    return `<p>${escapar(texto || "Todavía no hay datos.")}</p>`;
}

// ---------- Página ----------
document.addEventListener("DOMContentLoaded", () => {
    const estante   = document.getElementById("contenedor-agentes");
    const buscador  = document.getElementById("buscador-agentes");
    const conteo    = document.getElementById("conteo-agentes");
    const sinResult = document.getElementById("alerta-sin-resultados");
    if (!estante) return;

    estante.innerHTML = listaAgentes.map(ag => ag.generarCard(FACCION_DE[ag.id])).join("");

    // Orden: el de los datos (agrupados por facción), por nombre o por rango.
    const ordenOriginal = [...estante.children];
    const selectOrden = document.getElementById("orden-agentes");
    selectOrden?.addEventListener("change", () => {
        const agenteDe = li => BD_agentes[li.querySelector(".vhs").dataset.idAgente];
        const porNombre = (x, y) => agenteDe(x).nombre.localeCompare(agenteDe(y).nombre, "es");
        const ordenes = {
            faccion: () => ordenOriginal,
            nombre:  () => [...ordenOriginal].sort(porNombre),
            rango:   () => [...ordenOriginal].sort((x, y) =>
                         (agenteDe(x).rango || "Z").localeCompare(agenteDe(y).rango || "Z") || porNombre(x, y)),
        };
        estante.append(...(ordenes[selectOrden.value] || ordenes.faccion)());
    });

    // Botones de filtro generados desde los catálogos: así nunca falta un atributo o rol.
    function crearFiltros(idGrupo, catalogo, campo) {
        const grupo = document.getElementById(idGrupo);
        const usados = new Set(listaAgentes.map(a => a[campo]));
        const opciones = Object.entries(catalogo).filter(([valor]) => usados.has(valor));
        grupo.innerHTML = [["", { nombre: "Todos" }], ...opciones].map(([valor, info]) => `
            <button type="button" class="filtro" data-valor="${escapar(valor)}" aria-pressed="${valor === ""}"
                    ${campo === "atributo" && valor ? `data-atributo="${escapar(valor)}"` : ""}>
                ${info.icono ? `<span class="material-symbols-outlined" aria-hidden="true">${info.icono}</span>` : ""}
                ${escapar(info.nombre)}
            </button>`).join("");
        return grupo;
    }

    const estado = { atributo: "", especificacion: "", texto: "" };
    const normalizar = s => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

    function aplicarFiltros() {
        let visibles = 0;
        estante.querySelectorAll(".agente-card").forEach(card => {
            const agente = BD_agentes[card.querySelector(".vhs").dataset.idAgente];
            const visible =
                (!estado.atributo || agente.atributo === estado.atributo) &&
                (!estado.especificacion || agente.especificacion === estado.especificacion) &&
                (!estado.texto || normalizar(`${agente.nombre} ${agente.id}`).includes(estado.texto));
            card.hidden = !visible;
            if (visible) visibles++;
        });
        conteo.textContent = `${visibles} ${visibles === 1 ? "agente" : "agentes"}`;
        sinResult.hidden = visibles !== 0;
    }

    [["filtro-atributo", ATRIBUTOS, "atributo"], ["filtro-rol", ROLES, "especificacion"]].forEach(([id, catalogo, campo]) => {
        const grupo = crearFiltros(id, catalogo, campo);
        grupo.addEventListener("click", e => {
            const boton = e.target.closest(".filtro");
            if (!boton) return;
            grupo.querySelectorAll(".filtro").forEach(b => b.setAttribute("aria-pressed", String(b === boton)));
            estado[campo] = boton.dataset.valor;
            aplicarFiltros();
        });
    });

    buscador.addEventListener("input", () => {
        estado.texto = normalizar(buscador.value.trim());
        aplicarFiltros();
    });

    document.getElementById("limpiar-filtros")?.addEventListener("click", () => {
        estado.atributo = estado.especificacion = estado.texto = "";
        buscador.value = "";
        document.querySelectorAll(".filtro").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.valor === "")));
        aplicarFiltros();
        buscador.focus();
    });

    aplicarFiltros();

    // ---------- Modal de ficha ----------
    const modalEl = document.getElementById("agenteModal");
    const modal   = new bootstrap.Modal(modalEl);
    const $ = id => document.getElementById(id);

    function abrirFicha(id) {
        const info = BD_agentes[id];
        if (!info) return;
        $("modalNombre").textContent      = info.nombre;
        $("modalAtributo").textContent    = nombreAtributo(info.atributo);
        $("modalRol").textContent         = nombreRol(info.especificacion);
        $("modalRango").textContent       = info.rango ? `Rango ${info.rango}` : "";
        $("modalRango").hidden            = !info.rango;
        $("modalFaccion").textContent     = FACCION_DE[info.id] || "";
        $("modalFaccion").hidden          = !FACCION_DE[info.id];
        $("modalImagen").src              = info.imagen || IMAGEN_VACIA;
        $("modalImagen").alt              = `Retrato de ${info.nombre}`;
        $("modalDescripcion").textContent = info.descripcion || "Todavía no hay descripción.";
        modalEl.querySelector(".modal-content").dataset.atributo = info.atributo || "";

        if (info.tieneBuilds()) {
            $("modalBuildPremium").innerHTML      = renderBuildHTML(info.dataBuilds.buildPremium);
            $("modalBuildF2P").innerHTML          = renderBuildHTML(info.dataBuilds.buildF2P);
            $("modalEquiposContenedor").innerHTML = renderEquiposHTML(info.dataBuilds.equipos);
        } else {
            $("modalBuildPremium").innerHTML      = textoPlano(info.buildpremium);
            $("modalBuildF2P").innerHTML          = textoPlano(info.buildF2P);
            $("modalEquiposContenedor").innerHTML = textoPlano(info.sinergias);
        }
        bootstrap.Tab.getOrCreateInstance($("perfil-tab")).show();
        modal.show();
    }

    estante.addEventListener("click", e => {
        const boton = e.target.closest(".vhs");
        if (boton) abrirFicha(boton.dataset.idAgente);
    });

    // Enlace directo desde Facciones: personajes.html?agente=<id>
    const pedido = new URLSearchParams(location.search).get("agente");
    if (pedido && BD_agentes[pedido]) abrirFicha(pedido);
});
