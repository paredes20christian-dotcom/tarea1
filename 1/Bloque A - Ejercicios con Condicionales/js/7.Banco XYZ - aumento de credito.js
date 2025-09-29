const prompt = require('prompt-sync')();

/*
Banco XYZ – aumento de crédito

Boceto principal:
1. Entrada: Leer el crédito actual y el tipo de tarjeta.
2. Proceso: Calcular el nuevo límite de crédito según el tipo de tarjeta.
3. Salida: Mostrar el nuevo crédito.

*/

// 1. Entrada: Solicitar al usuario el crédito actual y el tipo de tarjeta

let creditoActual = parseFloat(prompt('Ingrese el crédito actual: '));
let tipoTarjeta = parseInt(prompt('Ingrese el tipo de tarjeta (1, 2, 3 u otro): '));

// 2. Proceso: Determinar el porcentaje de aumento según el tipo de tarjeta
let porcentajeAumento;

if (tipoTarjeta === 1) {
    porcentajeAumento = 0.25; // 25%
} else if (tipoTarjeta === 2) {
    porcentajeAumento = 0.35; // 35%
} else if (tipoTarjeta === 3) {
    porcentajeAumento = 0.40; // 40%
} else {
    porcentajeAumento = 0.50; // 50% para otros tipos
}

// Calcular el nuevo crédito
let nuevoCredito = creditoActual + (creditoActual * porcentajeAumento);

// 3. Salida: Mostrar el nuevo crédito
console.log(`Nuevo crédito: $${nuevoCredito}`);