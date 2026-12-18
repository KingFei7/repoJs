"use strict"

function Persona (nombre, apellidos, edad, aficion){
    this.nombre = nombre;
    this.apellidos = apellidos;
    this.edad = edad;
    this.aficion = aficion;
}

Persona.prototype.imprimirDatos = function() {
    return `${this.nombre} ${this.apellidos}`;
}

Persona.prototype.imprimirEdad = function() {
    return `${this.nombre} tiene ${this.edad} años`;
}

Persona.prototype.meGusta = function() {
    return `A ${this.nombre} le gusta ${this.aficion}`
}