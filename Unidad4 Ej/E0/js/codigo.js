"use strict";

const nombres = ['Carlos', 'Mercedes', 'Javier']
console.log(nombres);
for (const nombre of nombres) {
    console.log(nombre);
}

const frutas = ['Melón', 'Piña', 'Manzana']
console.log(frutas.includes('Melón'))
console.log(frutas.indexOf('Piña'))
console.log(frutas.indexOf('Pera'))
console.log(frutas.join(', '));

const mas = frutas.concat('Kiwi')
console.log(mas)

console.log('Carlos'.localeCompare('Mercedes', 'es'));
console.log('Zorro'.localeCompare('Ana','es'))

const palabras = ['árbol', 'Zorra', 'Álamo',];
palabras.sort((a, b) => 
    a.localeCompare(b, 'es', { sensitivity: "base" })
);

console.log(palabras);