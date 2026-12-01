"use strict";

window.onload = principal;
const array = [];
function principal() {
    document.getElementById("anadir").onclick = anadirPalabra;
    document.getElementById("eliminar").onclick = eliminarUltima;
    document.getElementById("resumen").onclick = mostrarResumen;
}


function anadirPalabra() {
    //Cadena de la entrada con trim()
    const palabra = document.getElementById("entrada").value.trim();

    if (palabra === "") {
        document.getElementById("salida").textContent = "Pon algo en la entrada"
        return;
    }

    //Introducimos el array en el siguiente índice
    array.push(palabra);
    document.getElementById("salida").textContent = "Palabra añadida al array: " + palabra;
}

function eliminarUltima() {
    //Si el array no tiene longitud, no se puede eliminar nada
    if (array.length == 0) {
        document.getElementById("salida").textContent = "No se ha introducido nada en el array, no puedes borrar"
        return;
    }

    //Último elemento, antes de borrarlo, si lo hacemos después, no podremos recuperar la palabra
    const ultima = array[array.length - 1];
    //Elimina el último índice del array
    array.pop();
    document.getElementById("salida").textContent = "Has eliminado la palabra: " + ultima;
}

function mostrarResumen() {
    if (array.length == 0) {
        //Si no hay nada
        document.getElementById("salida").textContent = "Introduce palabras en el array antes de hacer el resumen"
        return;
    }
    if (array.length == 1) {
        //Si solo hay un elemento
        document.getElementById("salida").textContent = "Número total: " + array.length +
        "\nÚnica palabra: " + array[0]

        "\n\nComo solo hay una palabra, no hace falta ordenar"
        return;
    }

    if (array.length > 1) {
        //Hago dos copias del array original, cada una con un orden distinto, aplico localeCompare para que apliquen los acentos y la ñ
        const arrayAscendente = [...array].sort((a, b) => 
        a.localeCompare(b, "es", { sensitivity: "base" })); 
        const arrayDescendente = [...array].sort((a, b) => 
        b.localeCompare(a, "es", { sensitivity: "base" }));
        document.getElementById("salida").textContent = "Número total: " + array.length +
        "\nPrimera palabra: " + array[0] + 
        "\nÚltima palabra: " + array[array.length - 1] +
        "\n\nOrden de inserción: " + array.join(', ') + 
        "\nOrden ascendente: " + arrayAscendente.join(', ') + 
        "\nOrden descendente: " + arrayDescendente.join(', ')
        //Join añade una cadena especifica entre elemento y elemento
    }
}