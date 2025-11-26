function resultado() {
    const nombreGuardado = localStorage.getItem("nombreActual");
    if (!nombreGuardado) {
        alert("No se encontró un nombre de jugador. Volviendo a la pantalla de inicio.");
        window.location.href = "bienvenido.html";
        return;
    }

    let p1 = document.getElementById('p11') && document.getElementById('p11').checked ? 1 : 0;
    let p2 = document.getElementById('p24') && document.getElementById('p24').checked ? 1 : 0;
    let p3 = document.getElementById('p33') && document.getElementById('p33').checked ? 1 : 0;
    let p4 = document.getElementById('p41') && document.getElementById('p41').checked ? 1 : 0;
    let p5 = document.getElementById('p52') && document.getElementById('p52').checked ? 1 : 0;
    let p6 = document.getElementById('p61') && document.getElementById('p61').checked ? 1 : 0;
    let p7 = document.getElementById('p73') && document.getElementById('p73').checked ? 1 : 0;
    let p8 = document.getElementById('p88') && document.getElementById('p88').checked ? 1 : 0;
    let p9 = document.getElementById('p91') && document.getElementById('p91').checked ? 1 : 0;
    let p10 = document.getElementById('p01') && document.getElementById('p01').checked ? 1 : 0;

    const nota = p1 + p2 + p3 + p4 + p5 + p6 + p7 + p8 + p9 + p10;

    localStorage.setItem("puntaje", nota);

    const nombre = nombreGuardado.trim() || "Jugador";
    const jugador = {
        nombre: nombre,
        puntaje: nota,
    };

    // Recuperar jugadores anteriores de manera segura
    let jugadores = [];
    try {
        const raw = localStorage.getItem("Jugador");
        if (raw) {
            jugadores = JSON.parse(raw);
            if (!Array.isArray(jugadores)) {
                console.warn("La clave 'Jugador' no es un array. Se reseteará.");
                jugadores = [];
            }
        }
    } catch (err) {
        console.error("Error al parsear 'Jugador' desde localStorage:", err);
        jugadores = [];
    }

    // Agregar jugador y guardar
    jugadores.push(jugador);
    try {
        localStorage.setItem("Jugador", JSON.stringify(jugadores));
        console.log("Jugador guardado:", jugador);
    } catch (err) {
        console.error("No se pudo guardar 'Jugador' en localStorage:", err);
    }

    // (Opcional) limpiar el nombre actual para forzar que el próximo jugador escriba nombre
    // localStorage.removeItem("nombreActual");

    // Redirigir a la página de resultados
    window.location.href = "respuestas.html";
}

function mostrarResultado() {
    const puntaje = localStorage.getItem("puntaje");
    const mensaje = document.getElementById("mensaje");
    const nombre = localStorage.getItem("nombreActual") || "Jugador";

    if (mensaje) {
        if (puntaje !== null) {
            mensaje.textContent = `${nombre}, tu cantidad de aciertos es: ${puntaje} de 10.`;
        } else {
            mensaje.textContent = "No se encontró ningún resultado.";
        }
    }

    mostrarTablaJugadores();
}

function mostrarTablaJugadores() {
    const tabla = document.getElementById("tablaJugadores");
    if (!tabla) {
        console.warn("No se encontró el elemento #tablaJugadores en el DOM.");
        return;
    }
    const tbody = tabla.querySelector("tbody");
    if (!tbody) {
        console.warn("La tabla no tiene <tbody>.");
        return;
    }

    // Recuperar jugadores con try/catch
    let jugadores = [];
    try {
        jugadores = JSON.parse(localStorage.getItem("Jugador")) || [];
        if (!Array.isArray(jugadores)) jugadores = [];
    } catch (err) {
        console.error("Error al parsear 'Jugador':", err);
        jugadores = [];
    }

    // Si no hay jugadores, mostrar fila informativa
    if (jugadores.length === 0) {
        tbody.innerHTML = `<tr><td colspan="3" style="text-align:center;">No hay jugadores registrados</td></tr>`;
        return;
    }

    // Ordenar por puntaje descendente
    jugadores.sort((a, b) => b.puntaje - a.puntaje);

    // Llenar la tabla
    tbody.innerHTML = "";
    jugadores.forEach((j) => {
        const fila = document.createElement("tr");
        const tdNombre = document.createElement("td");
        const tdPuntaje = document.createElement("td");

        tdNombre.textContent = j.nombre || "Jugador";
        tdPuntaje.textContent = j.puntaje != null ? j.puntaje : "-";

        fila.appendChild(tdNombre);
        fila.appendChild(tdPuntaje);
        tbody.appendChild(fila);
    });

    console.log("Tabla actualizada. Jugadores:", jugadores);
}

function borrarHistorial() {
    if (confirm("¿Seguro que quieres borrar el historial de jugadores?")) {
        localStorage.removeItem("Jugador");
        alert("Historial eliminado.");
        // recargar para que la tabla se actualice
        location.reload();
    }
}

window.onload = mostrarResultado;
