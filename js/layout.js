/* ============================================================
   Layout compartido: cabecera, pie y tema claro/oscuro.
   Cada página incluye:
     <div id="cabecera"></div> ... <div id="pie"></div>
     <script src="RAIZ/js/layout.js" data-raiz="RAIZ" data-pagina="clave"></script>
   donde RAIZ es "." en index.html y ".." en Componentes/.
   El tema inicial lo aplica un script en línea del <head> para evitar parpadeo.
   ============================================================ */
(function () {
    const script = document.currentScript;
    const raiz   = script?.dataset.raiz || ".";
    const pagina = script?.dataset.pagina || "";
    const ruta   = p => `${raiz}/${p}`;

    const PAGINAS = [
        { clave: "agentes",   texto: "Agentes",   href: "Componentes/personajes.html" },
        { clave: "facciones", texto: "Facciones", href: "Componentes/facciones.html" },
        { clave: "noticias",  texto: "Noticias",  href: "Componentes/noticias.html" },
        { clave: "enlaces",   texto: "Enlaces",   href: "Componentes/enlaces.html" },
        { clave: "contacto",  texto: "Contacto",  href: "Componentes/contacto.html" },
    ];

    const REDES = [
        { texto: "X (Twitter)", icono: "bi-twitter-x", href: "https://twitter.com/ZZZ_EN" },
        { texto: "YouTube",     icono: "bi-youtube",   href: "https://www.youtube.com/@ZenlessZoneZero" },
        { texto: "Instagram",   icono: "bi-instagram", href: "https://www.instagram.com/zenlesszonezero/" },
        { texto: "Discord",     icono: "bi-discord",   href: "https://discord.com/invite/zenlesszonezero" },
    ];

    const enlacesNav = PAGINAS.map(p => {
        const activa = p.clave === pagina;
        return `<a class="nav-link${activa ? " active" : ""}" href="${ruta(p.href)}"${activa ? ' aria-current="page"' : ""}>${p.texto}</a>`;
    }).join("");

    const cabecera = document.getElementById("cabecera");
    if (cabecera) {
        cabecera.outerHTML = `
        <a class="saltar" href="#contenido">Saltar al contenido</a>
        <header class="cabecera">
            <nav class="navbar navbar-expand-lg" aria-label="Principal">
                <div class="container">
                    <a class="marca" href="${ruta("index.html")}">ZZZ<span>Wiki</span></a>
                    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#menu"
                            aria-controls="menu" aria-expanded="false" aria-label="Abrir menú">
                        <span class="material-symbols-outlined" aria-hidden="true">menu</span>
                    </button>
                    <div class="collapse navbar-collapse" id="menu">
                        <div class="navbar-nav">${enlacesNav}</div>
                        <button class="boton-tema ms-lg-auto" id="themeToggleBtn" type="button">
                            <span class="material-symbols-outlined" aria-hidden="true"></span>
                            <span class="boton-tema-texto"></span>
                        </button>
                    </div>
                </div>
            </nav>
        </header>`;
    }

    const pie = document.getElementById("pie");
    if (pie) {
        const redes = REDES.map(r =>
            `<a href="${r.href}" target="_blank" rel="noopener" aria-label="${r.texto}"><i class="bi ${r.icono}" aria-hidden="true"></i></a>`
        ).join("");
        pie.outerHTML = `
        <footer class="pie">
            <div class="container pie-rejilla">
                <div>
                    <p class="marca">ZZZ<span>Wiki</span></p>
                    <p class="pie-nota">Wiki hecha por fans como proyecto académico. Zenless Zone Zero, sus personajes e imágenes pertenecen a HoYoverse. Este sitio no está afiliado ni respaldado por HoYoverse.</p>
                </div>
                <nav aria-label="Pie de página">
                    <ul class="pie-enlaces">
                        ${PAGINAS.map(p => `<li><a href="${ruta(p.href)}">${p.texto}</a></li>`).join("")}
                        <li><a href="${ruta("Componentes/politica.html")}">Política de privacidad</a></li>
                    </ul>
                </nav>
                <div class="pie-redes">${redes}</div>
            </div>
            <p class="container pie-copy">&copy; 2026 ZZZ Wiki. Proyecto académico.</p>
        </footer>`;
    }

    // ---------- Tema claro / oscuro ----------
    const CLAVE_TEMA = "zzz-theme";

    function aplicarTema(tema) {
        document.documentElement.dataset.bsTheme = tema;
        const boton = document.getElementById("themeToggleBtn");
        if (!boton) return;
        const oscuro = tema === "dark";
        boton.querySelector(".material-symbols-outlined").textContent = oscuro ? "light_mode" : "dark_mode";
        boton.querySelector(".boton-tema-texto").textContent = oscuro ? "Tema claro" : "Tema oscuro";
        boton.setAttribute("aria-pressed", String(oscuro));
    }

    aplicarTema(document.documentElement.dataset.bsTheme === "dark" ? "dark" : "light");

    document.getElementById("themeToggleBtn")?.addEventListener("click", () => {
        const siguiente = document.documentElement.dataset.bsTheme === "dark" ? "light" : "dark";
        aplicarTema(siguiente);
        try { localStorage.setItem(CLAVE_TEMA, siguiente); } catch (e) { /* almacenamiento bloqueado */ }
    });
})();
