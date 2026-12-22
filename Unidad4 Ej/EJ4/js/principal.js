
const personas = [
    new Persona ("Paquito", "Thinjausen", 19, "escuchar música"),
    new Persona ("Wanda", "Maximoff", 30, "leer el Dark Hole"),
    new Persona ("Ryan", "Gosling", 46 , "actuar y cantar"),
    new Persona ("Javier", "González Mellado", 53 , "el periodismo")
];

console.table(personas);

console.log(personas[0].imprimirDatos())
console.log(personas[0].imprimirEdad())
console.log(personas[0].meGusta())

console.log(personas[1].imprimirDatos())
console.log(personas[1].imprimirEdad())
console.log(personas[1].meGusta())

console.log("El resultado esperado de personas[0].imprimirDatos === personas[1].imprimirDatos es: "+
    (personas[0].imprimirDatos === personas[1].imprimirDatos))

console.log(Object.getPrototypeOf(personas[0]) === Persona.prototype)

function mostrarPersonas() {

    const listado = document.getElementById("listadoPersonas")

    listado.textContent = ""; 
    
    for (const persona of personas) { 

        const parrafo = document.createElement("p");

        parrafo.textContent =
            `${persona.imprimirDatos()} - ${persona.imprimirEdad()}`;
        
        listado.appendChild(parrafo)
    } 
}

function mostrarAficiones() {
    const aficiones = document.getElementById('resultadoAficiones')

    aficiones.textContent = "";

    for (const persona of personas) {
        const parrafo = document.createElement("p");

        parrafo.textContent =
            `${persona.meGusta()}`

        aficiones.appendChild(parrafo);
    }
}

function agregarPersona() {
    const nombre = document.getElementById("nombre").value.trim();
    const apellidos = document.getElementById("apellidos").value.trim();
    let edad = document.getElementById("edad").value.trim();
    const aficion = document.getElementById("aficion").value.trim();

    const mensaje = document.getElementById("mensajeAlta");

    if (nombre == "" || apellidos == "" || edad == "" || aficion == "") {
        mensaje.textContent = "Rellena todos los campos"
        mensaje.className = "error"
        return;
    }
    
    const edadDef = Number(edad)

    if (!Number.isInteger(edad) || edad < 0) {
        mensaje.textContent = "La edad debe ser un número entero y positivo"
        mensaje.className = "error";
        return;
    }

    const NuevaPersona = new Persona (nombre, apellidos, edadDef, aficion);

    personas.push(NuevaPersona)

    mensaje.textContent = "Persona registrada correctamente.";
    mensaje.className = "correcto";

    mostrarPersonas();
    mostrarAficiones();
}

function comprobarPrototipos() {
    const resultado = document.getElementById("resultadoPrototipos");
    const mismoMetodo =
        personas[0].imprimirDatos === personas[1].imprimirDatos;
    const mismoPrototipo =
        Object.getPrototypeOf(personas[0]) === Persona.prototype;
    
    resultado.textContent = "";

    const parrafo1 = document.createElement("p");
    parrafo1.textContent = `¿Comparten el mismo método? ${mismoMetodo}`
    resultado.appendChild(parrafo1)

    const parrafo2 = document.createElement("p");
    parrafo2.textContent  =  `¿El prototipo es Persona.prototype? ${mismoPrototipo}` 
    resultado.appendChild(parrafo2);
}