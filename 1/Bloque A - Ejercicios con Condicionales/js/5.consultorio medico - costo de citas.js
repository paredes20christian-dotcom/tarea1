const prompt = require('readline-sync').question;

/*
Consultorio médico – costo de citas

Boceto principal:
1. Entrada: Leer el número de la cita.
2. Proceso: Calcular el costo de la cita y el acumulado hasta esa cita.
3. Salida: Mostrar el costo de la cita y el acumulado.

*/

// Entrada: leer el número de la cita
const cita = parseInt(prompt('Ingrese el número de la cita: '));

// Proceso: calcular el costo de la cita según el rango
function obtenerCostoCita(numero) {
    if (numero >= 1 && numero <= 3) return 200;
    if (numero >= 4 && numero <= 5) return 150;
    if (numero >= 6 && numero <= 8) return 100;
    if (numero >= 9) return 50;
    return 0; // Para casos fuera de rango
}

// Calcular el acumulado sumando el costo de cada cita hasta la actual
let acumulado = 0;
for (let i = 1; i <= cita; i++) {
    acumulado += obtenerCostoCita(i);
}

const costoActual = obtenerCostoCita(cita);

// Salida: mostrar el costo de la cita y el acumulado
console.log(`Costo cita ${cita}: $${costoActual} – Acumulado: $${acumulado}`);

