"use strict";

const claveNombre = "e06_nombre";
const claveTema = "e06_tema";
const claveNota = "e06_nota";

function principal() {
    document.getElementById("btnGuardar").onclick = guardar;
    document.getElementById("btnRecuperar").onclick = recuperar;
    document.getElementById("btnBorrar").onclick = borrar;
    document.getElementById("btnGuardarNota").onclick = guardarNota;

    recuperar();
    recuperarNota();
}

function cambiarTema(tema) {
    if (tema === "black") {
        document.body.style.backgroundColor = "#000000";
        document.body.style.color = "#ffffff";
    } else {
        document.body.style.backgroundColor = "#ffffff";
        document.body.style.color = "#000000";
    }
}

function guardar() {
    const user = document.getElementById("nombreUsuario").value.trim();
    const tema = document.getElementById("temas").value;

    if (user === "") {
        document.getElementById("estado").textContent = "Error: introduce un nombre de usuario.";
        return;
    }

    localStorage.setItem(claveNombre, user);
    localStorage.setItem(claveTema, tema);
    cambiarTema(tema);
    document.getElementById("estado").textContent = "Preferencias guardadas para " + user + ".";
}

function recuperar() {
    const user = localStorage.getItem(claveNombre);
    const tema = localStorage.getItem(claveTema);

    if (user === null || tema === null) {
        document.getElementById("nombreUsuario").value = "";
        document.getElementById("temas").value = "clear";
        cambiarTema("clear");
        document.getElementById("estado").textContent = "No hay preferencias guardadas.";
        return;
    }

    document.getElementById("nombreUsuario").value = user;
    document.getElementById("temas").value = tema;
    cambiarTema(tema);
    document.getElementById("estado").textContent = "Preferencias recuperadas para " + user + ".";
}

function borrar() {
    localStorage.removeItem(claveNombre);
    localStorage.removeItem(claveTema);

    document.getElementById("nombreUsuario").value = "";
    document.getElementById("temas").value = "clear";
    cambiarTema("clear");
    document.getElementById("estado").textContent = "Preferencias eliminadas.";
}

function guardarNota() {
    const nota = document.getElementById("nota").value;

    sessionStorage.setItem(claveNota, nota);
    document.getElementById("estado").textContent = "Nota temporal guardada.";
}

function recuperarNota() {
    const nota = sessionStorage.getItem(claveNota);

    if (nota !== null) {
        document.getElementById("nota").value = nota;
    }
}

window.onload = principal;