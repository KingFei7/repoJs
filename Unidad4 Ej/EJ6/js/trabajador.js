"use strict";

class Trabajador extends Persona {

    constructor(nombre, apellidos, edad, aficion, oficio) {
        super(nombre, apellidos, edad, aficion);
        this.oficio = oficio;
    }

    imprimirOficio() {
        return `${this.nombre} trabaja como ${this.oficio}`;
    }
    
    meGusta() {
        return `${super.meGusta()} trabaja como ${this.oficio}.`
    }
}