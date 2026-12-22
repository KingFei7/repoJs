"use strict";

class Persona {

    constructor(nombre, apellidos, edad, aficion) {
        this.nombre = nombre;
        this.apellidos = apellidos;
        this.edad = edad;
        this.aficion = aficion
    }

    imprimirDatos() {
        return `${this.nombre} ${this.apellidos}`;
    }

    imprimirEdad() {
        return `${this.nombre} tiene ${this.edad} años.`;
    }

    meGusta() {
        return `A ${this.nombre} le gusta ${this.aficion}.`
    }
}