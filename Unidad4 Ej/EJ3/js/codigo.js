"use strict"; 

window.onload = principal;

function principal() {
    document.getElementById("btnMostrar").onclick = mostrarContactos;
    document.getElementById("btnLimpiar").onclick = limpiarFormulario;
    document.getElementById("btnAgregar").onclick = agregarContacto;
    document.getElementById("btnBuscar").onclick = buscarContacto;
    document.getElementById("btnEliminar").onclick = eliminarContacto;
    document.getElementById("btnOrdenarNombre").onclick = ordenarPorNombre;
    document.getElementById("btnOrdenarApellidos").onclick = ordenarPorApellidos;
}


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

function limpiarFormulario() { 
document.getElementById("nombre").value = ""; 
document.getElementById("apellidos").value = ""; 
document.getElementById("movil").value = ""; 
document.getElementById("email").value = ""; 
document.getElementById("ciudad").value = ""; 
} 

function validarTelefono(movil) { 
    const patron = /^[67][0-9]{8}$/; 
    return patron.test(movil.trim()); 
} 

function validarEmail(email) { 
    const patron = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; 
    return patron.test(email.trim()); 
} 

function mostrarContactos() { 
const listado = document.getElementById("listado"); 
// Comprobar si la agenda está vacía. 
if (contactos.length === 0) { 
listado.textContent = "No hay contactos en la agenda."; 
return; 
} 
// Construir la cabecera. 
let html = "<table>"; 
html += "<tr>"; 
html += "<th>Nombre</th>"; 
html += "<th>Apellidos</th>"; 
html += "<th>Móvil</th>"; 
html += "<th>Email</th>"; 
html += "<th>Ciudad</th>"; 
html += "</tr>"; 
// Crear una fila por contacto. 
for (let i = 0; i < contactos.length; i++) { 
const contacto = contactos[i]; 
html += "<tr>"; 
html += "<td>" + contacto.nombre + "</td>"; 
html += "<td>" + contacto.apellidos + "</td>"; 
html += "<td>" + contacto.movil + "</td>"; 
html += "<td>" + contacto.email + "</td>"; 
html += "<td>" + contacto.ciudad + "</td>"; 
html += "</tr>"; 
} 
html += "</table>"; 
listado.innerHTML = html; 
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

function buscarContacto() { 
    // Leer el móvil y obtener el elemento de salida. 
    const movil = document.getElementById("movilBusqueda").value.trim(); 
    const resultado = document.getElementById("resultadoBusqueda"); 
    // Validar el número de móvil. 
    if (!validarTelefono(movil)) { 
        resultado.textContent = "El número de móvil no es válido."; 
        resultado.className = "error"; 
        return; 
    } 
    // Buscar la posición del contacto. 
    const posicion = buscarPosicionPorMovil(movil); 
    if (posicion === -1) { 
        resultado.textContent = "Contacto no encontrado."; 
        resultado.className = "error"; 
        return; 
    } 
    // Obtener el objeto y mostrar sus propiedades. 
    const contacto = contactos[posicion]; 
    resultado.textContent = 
    "Nombre: " + contacto.nombre + 
    " | Apellidos: " + contacto.apellidos + 
    " | Móvil: " + contacto.movil + 
    " | Email: " + contacto.email + 
    " | Ciudad: " + contacto.ciudad; 
    resultado.className = "correcto"; 
} 

function eliminarContacto() { 
    // Leer el móvil y obtener el elemento de salida. 
    const movil = document.getElementById("movilBusqueda").value.trim(); 
    const resultado = document.getElementById("resultadoBusqueda"); 
    // Validar el número de móvil. 
    if (!validarTelefono(movil)) { 
        resultado.textContent = "El número de móvil no es válido."; 
        resultado.className = "error"; 
        return; 
    } 
    // Localizar el contacto. 
    const posicion = buscarPosicionPorMovil(movil); 
    if (posicion === -1) { 
        resultado.textContent = "Contacto no encontrado."; 
        resultado.className = "error"; 
        return; 
    } 
    // Eliminar el objeto del array. 
    contactos.splice(posicion, 1); 
    // Confirmar y limpiar el campo de búsqueda. 
    resultado.textContent = "Contacto eliminado correctamente."; 
    resultado.className = "correcto"; 
    document.getElementById("movilBusqueda").value = ""; 
    // Actualizar el listado. 
    mostrarContactos(); 
}

function ordenarPorNombre() { 
// Ordenar por la propiedad nombre. 
    contactos.sort((a, b) => a.nombre.localeCompare(b.nombre)); 
    mostrarContactos(); 
}

function ordenarPorApellidos() { 
// Ordenar por la propiedad apellidos. 
    contactos.sort((a, b) => a.apellidos.localeCompare(b.apellidos)); 
    mostrarContactos(); 
} 