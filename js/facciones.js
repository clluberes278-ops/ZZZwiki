/* ============================================================
   Página de Facciones.
   Requiere (en este orden): modelos.js, datos/agentes.js, datos/facciones.js
   ============================================================ */
document.addEventListener("DOMContentLoaded", () => {
    const contenedor = document.getElementById("contenedor-facciones");
    if (!contenedor) return;

    // Los miembros se guardan como nombres; se enlazan a la ficha si coinciden con un agente.
    const porNombre = new Map();
    listaAgentes.forEach(a => {
        porNombre.set(a.nombre.toLowerCase(), a);
        porNombre.set(a.id.toLowerCase(), a);
    });
    const buscarAgente = nombre => porNombre.get(nombre.toLowerCase()) || null;

    contenedor.innerHTML = listaFacciones.map(f => f.generarCard(buscarAgente)).join("");
});
