"use strict"; 

const contactos = [
    { nombre: "Peter", apellidos: "Parker", movil: "655552222",
    email: "peter@example.com", ciudad: "Laredo" },
    { nombre: "Tony", apellidos: "Stark", movil: "666662222",
    email: "tony@example.com", ciudad: "Castro Urdiales" },
    { nombre: "Makoto", apellidos: "Naegi", movil: "611111111",
    email: "makoto@example.com", ciudad: "Santander" },
    { nombre: "Kyoko", apellidos: "Kirigiri", movil: "622221111",
    email: "kyoko@example.com", ciudad: "Camargo" }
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

    const nombre = document.getElementById("nombre").value.trim(); 
    const apellidos = document.getElementById("apellidos").value.trim(); 
    const movil = document.getElementById("movil").value.trim(); 
    const email = document.getElementById("email").value.trim(); 
    const ciudad = document.getElementById("ciudad").value.trim(); 
    const mensaje = document.getElementById("mensajeAlta"); 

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

function buscarPosicionPorMovil(movil) { 
    for (let i = 0; i < contactos.length; i++) { 
        if (contactos[i].movil === movil) { 
            return i; 
        } 
    } 
    return -1; 
} 