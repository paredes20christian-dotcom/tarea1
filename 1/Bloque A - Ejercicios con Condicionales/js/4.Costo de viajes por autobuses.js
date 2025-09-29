const prompt = require('prompt-sync')(); // Para leer datos desde consola

/*
Programa: Costo de viaje por autobuses
Lee el tipo de autobús, la distancia y la cantidad de personas.
Calcula el costo total y el costo por persona.
*/

// Entrada: Solicitar datos al usuario

// Leer tipo de autobús
let tipo = prompt("Ingrese el tipo de autobús (A, B o C): ").toUpperCase();

// Leer distancia en kilómetros
let distancia = parseFloat(prompt("Ingrese la distancia en kilómetros: "));

// Leer cantidad de personas
let personas = parseInt(prompt("Ingrese la cantidad de personas: "));

// Proceso: Definir tarifa por tipo de autobús
let tarifaPorKmPersona = 0;
if (tipo === 'A') {
    tarifaPorKmPersona = 2.0;
} else if (tipo === 'B') {
    tarifaPorKmPersona = 2.5;
} else if (tipo === 'C') {
    tarifaPorKmPersona = 3.0;
} else {
    console.log("Tipo de autobús inválido.");
    process.exit(1); // Termina el programa si el tipo es incorrecto
}

// Si hay menos de 20 personas, cobrar como si fueran 20
let personasCobradas = personas < 20 ? 20 : personas;

// Calcular costo total
let costoTotal = tarifaPorKmPersona * distancia * personasCobradas;

// Calcular costo por persona
let costoPorPersona = costoTotal / personas;

// Salida: Mostrar resultados
console.log(`Costo total: $${costoTotal.toFixed(2)} – Costo por persona: $${costoPorPersona.toFixed(2)}`);