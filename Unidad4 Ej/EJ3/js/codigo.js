"use strict"; 

const contactos = [
    { nombre: "Ana", apellidos: "Gómez", movil: "655555555",
    email: "ana@example.com", ciudad: "Torrelavega" },
    { nombre: "Carlos", apellidos: "Ruiz", movil: "666666666",
    email: "carlos@example.com", ciudad: "Laredo" },
    { nombre: "Laura", apellidos: "Sánchez", movil: "677777777",
    email: "laura@example.com", ciudad: "Castro Urdiales" },
    { nombre: "Javier", apellidos: "Fernández", movil: "688888888",
    email: "javier@example.com", ciudad: "Santoña" }
]; 

function validarTelefono(movil) { 
    const patron = /^[67][0-9]{8}$/; 
    return patron.test(movil.trim()); 
} 

function validarEmail(email) { 
    const patron = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; 
    return patron.test(email.trim()); 
} 

function agregarContacto() { 
// Leer los campos del formulario. 
const nombre = document.getElementById("nombre").value.trim(); 
const apellidos = document.getElementById("apellidos").value.trim(); 
const movil = document.getElementById("movil").value.trim(); 
const email = document.getElementById("email").value.trim(); 
const ciudad = document.getElementById("ciudad").value.trim(); 
const mensaje = document.getElementById("mensajeAlta"); 
// Validaciones: terminar la función si hay un error. 
if (nombre === "" || apellidos === "") { 
mensaje.textContent = "El nombre y los apellidos son obligatorios."; 
mensaje.className = "error"; 
return; 
} 
if (!validarTelefono(movil)) { 
mensaje.textContent = "El número de móvil no es válido."; 
mensaje.className = "error"; 
return; 
} 
if (buscarPosicionPorMovil(movil) !== -1) { 
mensaje.textContent = "Ya existe un contacto con ese móvil."; 
mensaje.className = "error"; 
return; 
} 
if (email !== "" && !validarEmail(email)) { 
mensaje.textContent = "El correo electrónico no es válido."; 
mensaje.className = "error"; 
return; 
} 
// Crear el objeto y añadirlo al array. 
const nuevoContacto = { 
nombre: nombre, apellidos: apellidos, movil: movil, 
email: email, ciudad: ciudad 
}; 

contactos.push(nuevoContacto); 
mensaje.textContent = "Contacto añadido correctamente."; 
mensaje.className = "correcto"; 
limpiarFormulario(); 
mostrarContactos(); 
} 