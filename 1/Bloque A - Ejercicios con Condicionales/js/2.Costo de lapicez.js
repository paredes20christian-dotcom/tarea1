const prompt = require('prompt-sync')(); // Importa la librería para leer datos del usuario

/*
Boceto:
Entrada: Leer la cantidad de lápices que compra el cliente.
Proceso: 
    - Si la cantidad es mayor o igual a 1000, el precio por lápiz es $0.85.
    - Si la cantidad es menor a 1000, el precio por lápiz es $0.90.
    - Calcular el costo total multiplicando la cantidad por el precio correspondiente.
Salida: Mostrar el total a pagar con dos decimales.
*/

// Solicitar al usuario la cantidad de lápices
const cantidad = parseInt(prompt('Ingrese la cantidad de lápices que desea comprar: '));

// Proceso: Determinar el precio por lápiz según la cantidad
let precioPorLapiz;
if (cantidad >= 1000) {
    precioPorLapiz = 0.85;
} else {
    precioPorLapiz = 0.90;
}

// Calcular el costo total
const total = cantidad * precioPorLapiz;

// Salida: Mostrar el total a pagar con dos decimales
console.log(`Total a pagar: $${total.toFixed(2)}`);