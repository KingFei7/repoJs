"use strict";

let $idIntervalo = null;

function principal() {
    document.getElementById("iniciar").onclick = iniciarReloj;
    document.getElementById("detener").onclick = detenerReloj;
    document.getElementById("fechaF").onchange = actualizarRelojes;

    iniciarReloj();
}

function formateaHora(fecha) {
    const horas = fecha.getHours();
    const minutos = fecha.getMinutes();
    const segundos = fecha.getSeconds();

    const hh = String(horas).padStart(2, "0");
    const mm = String(minutos).padStart(2, "0");
    const ss = String(segundos).padStart(2, "0");

    return hh + ":" + mm + ":" + ss;
}

function tiempoRestante(fechaFin) {
    const $fechaActual = new Date();
    const $diferencia = fechaFin.getTime() - $fechaActual.getTime();

    if ($diferencia <= 0) {
        return "La cuenta atrás ha terminado";
    }
    //Aquí elijo ceil porque si quedan 0.5 segundos sigue quedando un segundo, todavía no se ha acabado el tiempo 
    const $totalSegundos = Math.ceil($diferencia / 1000);
    //Aquí es al reves, porque si quedan 3.4 días, ya no quedan 4 días enteros, además, ese ,4 lo indican los otros datos
    const $dias = Math.floor($totalSegundos / 86400);
    const $horas = Math.floor(($totalSegundos % 86400) / 3600);
    const $minutos = Math.floor(($totalSegundos % 3600) / 60);
    const $segundos = $totalSegundos % 60;

    return "Quedan: " + $dias + " día(s), " + $horas + " hora(s), " +
        $minutos + " minuto(s) y " + $segundos + " segundo(s)";
}

function actualizarRelojes() {
    const $ahora = new Date();
    document.getElementById("relojActual").textContent = formateaHora($ahora);

    const $cuentaAtras = document.getElementById("cuentaRegresiva");
    const $valorFecha = document.getElementById("fechaF").value;

    if ($valorFecha === "") {
        $cuentaAtras.textContent = "Selecciona una fecha futura.";
        return;
    }

    const $fechaFin = new Date($valorFecha);

    if (Number.isNaN($fechaFin.getTime())) {
        $cuentaAtras.textContent = "Fecha no válida.";
        return;
    }

    $cuentaAtras.textContent = tiempoRestante($fechaFin);
}

function iniciarReloj() {
    if ($idIntervalo === null) {
        actualizarRelojes();
        $idIntervalo = setInterval(actualizarRelojes, 1000);
    }
}

function detenerReloj() {
    if ($idIntervalo !== null) {
        clearInterval($idIntervalo);
        $idIntervalo = null;
    }
}

window.onload = principal;