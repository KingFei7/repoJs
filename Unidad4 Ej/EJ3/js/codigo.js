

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
 
 
// Lista de contactos con datos iniciales de ejemplo.
// El móvil actúa como identificador único de cada contacto.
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
 
//Elimina todos los datos en los elementos del formulario de inserción
function limpiarFormulario() {
document.getElementById("nombre").value = "";
document.getElementById("apellidos").value = "";
document.getElementById("movil").value = "";
document.getElementById("email").value = "";
document.getElementById("ciudad").value = "";
}
 
//Devuelve un booleano
function validarTelefono(movil) {
    const patron = /^[67][0-9]{8}$/;
    return patron.test(movil.trim());
}
 
//Devuelve un booleano
function validarEmail(email) {
    const patron = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return patron.test(email.trim());
}

function mostrarContactos() {
const listado = document.getElementById("listado");

if (contactos.length === 0) {
listado.textContent = "No hay contactos en la agenda.";
return;
}
//La tabla se construye como una cadena, empezando por la fila de encabezados.
let html = "<table>";
html += "<tr>";
html += "<th>Nombre</th>";
html += "<th>Apellidos</th>";
html += "<th>Móvil</th>";
html += "<th>Email</th>";
html += "<th>Ciudad</th>";
html += "</tr>";
//Se añade una fila por cada contacto del array.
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
//La tabla completa se inserta en la página de una sola vez.
listado.innerHTML = html;
}

//Da de alta un nuevo contacto a partir de los datos del formulario.
//Valida los datos y, si son correctos, lo guarda y actualiza el listado.
function agregarContacto() {
    // Lectura de los campos, eliminando espacios al principio y al final.
    const nombre = document.getElementById("nombre").value.trim();
    const apellidos = document.getElementById("apellidos").value.trim();
    const movil = document.getElementById("movil").value.trim();
    const email = document.getElementById("email").value.trim();
    const ciudad = document.getElementById("ciudad").value.trim();
    const mensaje = document.getElementById("mensajeAlta");
 

    // Nombre y apellidos obligatorios.
    if (nombre === "" || apellidos === "") {
        mensaje.textContent = "El nombre y los apellidos son obligatorios.";
        mensaje.className = "error";
        return;
    }
    //Formato del móvil.
    if (!validarTelefono(movil)) {
        mensaje.textContent = "El número de móvil no es válido.";
        mensaje.className = "error";
        return;
    }
    //Móvil no repetido.
    if (buscarPosicionPorMovil(movil) !== -1) {
        mensaje.textContent = "Ya existe un contacto con ese móvil.";
        mensaje.className = "error";
        return;
    }
    //El email es opcional, pero si se indica debe ser válido.
    if (email !== "" && !validarEmail(email)) {
        mensaje.textContent = "El correo electrónico no es válido.";
        mensaje.className = "error";
        return;
    }
 
    //Creación del objeto con los datos ya validados.
    const nuevoContacto = {
        nombre: nombre, apellidos: apellidos, movil: movil,
        email: email, ciudad: ciudad
    };
 
    //Se guarda el contacto, se confirma el alta y se refresca la vista.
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
 

//Busca un contacto por el móvil indicado y muestra sus datos.

function buscarContacto() {
    const movil = document.getElementById("movilBusqueda").value.trim();
    const resultado = document.getElementById("resultadoBusqueda");
    // Se descartan los números con formato incorrecto antes de buscar.
    if (!validarTelefono(movil)) {
        resultado.textContent = "El número de móvil no es válido.";
        resultado.className = "error";
        return;
    }
    const posicion = buscarPosicionPorMovil(movil);
    if (posicion === -1) {
        resultado.textContent = "Contacto no encontrado.";
        resultado.className = "error";
        return;
    }
    // Contacto encontrado: se muestran sus datos en una sola línea.
    const contacto = contactos[posicion];
    resultado.textContent =
    "Nombre: " + contacto.nombre +
    " | Apellidos: " + contacto.apellidos +
    " | Móvil: " + contacto.movil +
    " | Email: " + contacto.email +
    " | Ciudad: " + contacto.ciudad;
    resultado.className = "correcto";
}

//Elimina el contacto cuyo móvil coincide con el indicado en la búsqueda.

function eliminarContacto() {
    const movil = document.getElementById("movilBusqueda").value.trim();
    const resultado = document.getElementById("resultadoBusqueda");
    //Se descartan los números con formato incorrecto antes de buscar.
    if (!validarTelefono(movil)) {
        resultado.textContent = "El número de móvil no es válido.";
        resultado.className = "error";
        return;
    }
    const posicion = buscarPosicionPorMovil(movil);
    if (posicion === -1) {
        resultado.textContent = "Contacto no encontrado.";
        resultado.className = "error";
        return;
    }
    //splice elimina un único elemento en la posición encontrada.
    contactos.splice(posicion, 1);
    //Se confirma la operación, se vacía el campo y se refresca el listado.
    resultado.textContent = "Contacto eliminado correctamente.";
    resultado.className = "correcto";
    document.getElementById("movilBusqueda").value = "";
    mostrarContactos();
}

//Ordena los contactos alfabéticamente por nombre y actualiza el listado.

function ordenarPorNombre() {
    //localeCompare respeta las reglas del idioma (tildes, eñes...).
    contactos.sort((a, b) => a.nombre.localeCompare(b.nombre));
    mostrarContactos();
}
 

//Ordena los contactos alfabéticamente por apellidos y actualiza el listado.
 
function ordenarPorApellidos() {
    //sort modifica el propio array, así que el nuevo orden se conserva.
    contactos.sort((a, b) => a.apellidos.localeCompare(b.apellidos));
    mostrarContactos();
}