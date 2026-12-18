function Vehiculo(marca, modelo) { 
this.marca = marca; 
this.modelo = modelo; 
} 
Vehiculo.prototype.informacion = function() { 
return `${this.marca} ${this.modelo}`; 
}; 
const vehiculo1 = new Vehiculo("Tesla", "Model Y"); 
const vehiculo2 = new Vehiculo("Ford", "Focus"); 
console.log(vehiculo1.informacion()); 
console.log(vehiculo2.informacion()); 
console.log(vehiculo1.informacion === vehiculo2.informacion);