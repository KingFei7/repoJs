"use strict";

const personas = [
    new Persona ("Ana", "García López", 25, "el senderismo"),
    new Persona ("Laura", "Gómez Díaz", 21, "la música"),
    new Trabajador ("Pedro", "Ruíz Pérez", 40, "la natación", "programador"),
    new Trabajador ("Carlos", "Martín Sáez", 40, "el ciclismo", "mecánico"),
    new Trabajador ("Marta", "Fernández Gil", 28, "la lectura", "profesora")
];

console.table(personas);

for (const persona of personas) {
    

    console.log(persona.imprimirDatos());
    console.log(persona.imprimirEdad());
    console.log(persona.meGusta());

    console.log("--------------------------");
}

console.log(personas[0] instanceof Persona);
console.log(personas[0] instanceof Trabajador);

console.log(personas[2] instanceof Persona);
console.log(personas[2] instanceof Trabajador);

function mostrarPersonas() {

    const listado = document.getElementById("listadoPersonas");

    listado.textContent = "";

    for (const persona of personas) {

        const parrafo = document.createElement("p");

        parrafo.textContent = `${persona.imprimirDatos()} - ${persona.imprimirEdad()}`;

        listado.appendChild(parrafo);
    }
}

function mostrarTrabajadores() {
    const listado = document.getElementById('listadoPersonas');

    listado.textContent = "";

    for (const persona of personas) {

        if (persona instanceof Trabajador) {

            const parrafo = document.createElement("p");

            parrafo.textContent = `${persona.imprimirDatos()} - ${persona.imprimirEdad()}`;

            listado.appendChild(parrafo);
        }
    }
}

function mostrarAficiones() {
    const aficiones = document.getElementById('resultadoAficiones')

    aficiones.textContent = "";

    for (const persona of personas) {
        const parrafo = document.createElement("p");

        parrafo.textContent = persona.meGusta()

        aficiones.appendChild(parrafo);
    }
}
function comprobarTipos() {

    const resultado = document.getElementById("resultadoTipos")

    resultado.textContent = ""

    for (const persona of personas) {

        const esPersonas = persona instanceof Persona;
        const esTrabajador = persona instanceof Trabajador;

        const parrafo = document.createElement("p");

        resultado.appendChild(parrafo);
    }
}
