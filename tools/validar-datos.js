// Valida la coherencia entre js/personajes.js y js/equipos_buils.js.
// Uso (desde la raíz del repo): node tools/validar-datos.js
const fs = require("fs");
const vm = require("vm");
const path = require("path");

const raiz = path.join(__dirname, "..");
const leer = f => fs.readFileSync(path.join(raiz, f), "utf8");

const ctx = { document: { addEventListener() {} }, console };
vm.createContext(ctx);
vm.runInContext(leer("js/equipos_buils.js") + ";this.BD_Builds = BD_Builds;", ctx);
vm.runInContext(leer("js/personajes.js") + ";this.listaAgentes = listaAgentes; this.listaFacciones = listaFacciones;", ctx);

const html = leer("Componentes/personajes.html");
const filtros = new Set([...html.matchAll(/data-valor="([^"]+)"/g)].map(m => m[1]));
const css = leer("Estilos/Base.css");

const errores = [];
const ids = new Set();
for (const a of ctx.listaAgentes) {
    if (ids.has(a.id)) errores.push(`id de agente duplicado: ${a.id}`);
    ids.add(a.id);
    if (!filtros.has(a.atributo)) errores.push(`${a.id}: atributo "${a.atributo}" sin botón de filtro`);
    if (!filtros.has(a.especificacion)) errores.push(`${a.id}: rol "${a.especificacion}" sin botón de filtro`);
    if (!css.includes(`[data-atributo="${a.atributo}"]`)) errores.push(`${a.id}: atributo "${a.atributo}" sin estilo en Base.css`);
    if (!ctx.BD_Builds[a.id]) errores.push(`${a.id}: sin entrada en BD_Builds`);
}
for (const [clave, datos] of Object.entries(ctx.BD_Builds)) {
    if (!ids.has(clave)) errores.push(`BD_Builds["${clave}"] no corresponde a ningún agente`);
    for (const eq of datos.equipos || [])
        for (const m of eq.miembros)
            if (!ids.has(m.id)) errores.push(`BD_Builds["${clave}"] equipo "${eq.nombre}": miembro "${m.id}" no es un id de agente`);
}

console.log(`${ids.size} agentes, ${ctx.listaFacciones.length} facciones, ${Object.keys(ctx.BD_Builds).length} builds`);
const unicos = [...new Set(errores)];
unicos.forEach(e => console.log("✗ " + e));
console.log(unicos.length ? `${unicos.length} problema(s)` : "✓ Sin problemas");
process.exit(unicos.length ? 1 : 0);
