// Valida la coherencia de los datos de js/datos/ con js/modelos.js y Estilos/Base.css.
// Uso (desde la raíz del repo): node tools/validar-datos.js
const fs = require("fs");
const vm = require("vm");
const path = require("path");

const raiz = path.join(__dirname, "..");
const leer = f => fs.readFileSync(path.join(raiz, f), "utf8");

const ctx = { document: { addEventListener() {} }, console };
vm.createContext(ctx);
vm.runInContext([
    leer("js/datos/builds.js"),
    leer("js/modelos.js"),
    leer("js/datos/agentes.js"),
    leer("js/datos/facciones.js"),
    "this.BD_Builds = BD_Builds; this.ATRIBUTOS = ATRIBUTOS; this.ROLES = ROLES;",
    "this.listaAgentes = listaAgentes; this.listaFacciones = listaFacciones;",
].join("\n;\n"), ctx);

const css = leer("Estilos/Base.css");
const errores = [];
const avisos = [];
const ids = new Set();
const nombres = new Set();

for (const a of ctx.listaAgentes) {
    if (ids.has(a.id)) errores.push(`id de agente duplicado: ${a.id}`);
    ids.add(a.id);
    nombres.add(a.nombre.toLowerCase());
    nombres.add(a.id.toLowerCase());
    if (!ctx.ATRIBUTOS[a.atributo]) errores.push(`${a.id}: atributo "${a.atributo}" no está en ATRIBUTOS (js/modelos.js)`);
    if (!ctx.ROLES[a.especificacion]) errores.push(`${a.id}: rol "${a.especificacion}" no está en ROLES (js/modelos.js)`);
    if (!css.includes(`[data-atributo="${a.atributo}"]`)) errores.push(`${a.id}: atributo "${a.atributo}" sin color en Base.css`);
    if (!ctx.BD_Builds[a.id]) avisos.push(`${a.id}: sin entrada en BD_Builds (se mostrará el texto de respaldo)`);
}

for (const [clave, datos] of Object.entries(ctx.BD_Builds)) {
    if (!ids.has(clave)) errores.push(`BD_Builds["${clave}"] no corresponde a ningún agente`);
    for (const eq of datos.equipos || []) {
        for (const m of eq.miembros) {
            if (!ids.has(m.id)) errores.push(`BD_Builds["${clave}"] equipo "${eq.nombre}": miembro "${m.id}" no es un id de agente`);
            if (!ctx.ROLES[m.rol]) avisos.push(`BD_Builds["${clave}"] equipo "${eq.nombre}": rol "${m.rol}" no está en ROLES`);
        }
    }
}

for (const f of ctx.listaFacciones) {
    for (const m of f.miembros) {
        if (!nombres.has(m.toLowerCase())) avisos.push(`Facción ${f.nombre}: "${m}" no tiene ficha de agente (se muestra sin enlace)`);
    }
}

console.log(`${ids.size} agentes, ${ctx.listaFacciones.length} facciones, ${Object.keys(ctx.BD_Builds).length} builds`);
[...new Set(avisos)].forEach(a => console.log("· aviso: " + a));
const unicos = [...new Set(errores)];
unicos.forEach(e => console.log("✗ " + e));
console.log(unicos.length ? `${unicos.length} error(es)` : "✓ Sin errores");
process.exit(unicos.length ? 1 : 0);
