"use strict";

window.onload = principal;

function principal() {
    document.getElementById("btnGenerar").onclick = iniciar;
}

const asignaturas = [
    "Matemáticas",
    "Lengua",
    "Inglés",
    "Física",
    "Música"
];
const nombres = [
    "Carlos", "Iker", "Alex", "Benito", "Chris",
    "Ryan", "Maya", "Fei", "Gabriel", "Makoto"
];

function generarNota() {
    return Math.round(Math.random() * 100) / 10;
}

function generarAlumnos() {
    const resultado = [];
    for (let fila = 0; fila < nombres.length; fila++) {
        const notas = [];
        for (let col = 0; col < asignaturas.length; col++) {
            notas.push(generarNota());
        }
        resultado.push([nombres[fila], notas]);
    }
    return resultado;
}

let alumnos = [];

function iniciar() {
    alumnos = generarAlumnos();
    console.table(alumnos);

    mostrarTabla();
    mostrarAprobados();
    mostrarSuspensas();
    mostrarMaximos();
}

function calcularMedia(notas) {
    let suma = 0;
    for (let i = 0; i < notas.length; i++) {
        suma += notas[i];
    }
    return suma / notas.length;
}

function mostrarTabla() {
    let html = '<table border="1">';
    html += "<tr>";
    html += "<th>Alumno</th>";
    for (let col = 0; col < asignaturas.length; col++) {
        html += "<th>" + asignaturas[col] + "</th>";
    }
    html += "<th>Media</th>";
    html += "</tr>";
    for (let fila = 0; fila < alumnos.length; fila++) {
        html += "<tr>";
        html += "<th>" + alumnos[fila][0] + "</th>";
        for (let col = 0; col < alumnos[fila][1].length; col++) {
            html += "<td>" + alumnos[fila][1][col].toFixed(1) + "</td>";
        }
        let media = calcularMedia(alumnos[fila][1]).toFixed(1);
        html += "<td>" + media + "</td>";
        html += "</tr>";
    }

    html += "</table>";
    document.getElementById("tablaCalificaciones").innerHTML = html;
}

function mostrarAprobados() {
    let aprobado = true;
    let aprobados = "";
    for (let fila = 0; fila < alumnos.length; fila++) {
        aprobado = true;
        for (let col = 0; col < alumnos[fila][1].length; col++) {
            if (alumnos[fila][1][col] < 5) {
                aprobado = false;
                break;
            }
        }
        if (aprobado === true) {
            aprobados += alumnos[fila][0] + ", ";
        }
    }
    if (aprobados === "") {
        //Lo he hecho de otra forma para no hacerlo todo igual
        document.getElementById("aprobados").textContent = "No ha aprobado nadie";
    } else {
        //Elimina la coma del ultimo alumno de la cadena
        aprobados = aprobados.substring(0, aprobados.length - 2);
        document.getElementById("aprobados").textContent = "Ha(n) aprobado: " + aprobados;
    }
}

function obtenerSuspensos(notas) {
    const suspensos = [];
    for (let col = 0; col < notas.length; col++) {
        if (notas[col] < 5) {
            suspensos.push([asignaturas[col], notas[col]]);
        }
    }
    return suspensos;
}

function mostrarSuspensas() {
    let contador = 0;
    let html = "";

    for (let fila = 0; fila < alumnos.length; fila++) {
        const suspensos = obtenerSuspensos(alumnos[fila][1]);
        if (suspensos.length > 0) {
            contador++;
            html += "<h3>" + alumnos[fila][0] + "</h3>";
            html += "<ul>";
            for (let col = 0; col < suspensos.length; col++) {
                html += "<li>" + suspensos[col][0] + ": " + suspensos[col][1].toFixed(1) + "</li>";
            }
            html += "</ul>";
        }
    }
    if (contador === 0) {
        html = "<p>Ningún alumno tiene asignaturas suspensas</p>";
    }
    document.getElementById("suspendidos").innerHTML = html;
}

function calcularMaximos() {
    const resultado = [];
    for (let col = 0; col < asignaturas.length; col++) {
        let maximo = 0;
        let mejoresAlumnos = [];
        for (let fila = 0; fila < alumnos.length; fila++) {
            let nota = alumnos[fila][1][col];
            if (nota > maximo) {
                maximo = nota;
                mejoresAlumnos = [alumnos[fila][0]];
            } else if (nota === maximo) {
                mejoresAlumnos.push(alumnos[fila][0]);
            }
        }
        resultado.push([asignaturas[col], maximo, mejoresAlumnos]);
    }
    return resultado;
}

function mostrarMaximos() {
    const maximos = calcularMaximos();
    let html = '<table border="1">';
    html += "<tr>";
    html += "<th>Asignatura</th>";
    html += "<th>Nota máxima</th>";
    html += "<th>Alumnos</th>";
    html += "</tr>";
    for (let i = 0; i < maximos.length; i++) {
        html += "<tr>";
        html += "<td>" + maximos[i][0] + "</td>";
        html += "<td>" + maximos[i][1].toFixed(1) + "</td>";
        html += "<td>" + maximos[i][2].join(", ") + "</td>";
        html += "</tr>";
    }
    html += "</table>";
    document.getElementById("maximos").innerHTML = html;
}