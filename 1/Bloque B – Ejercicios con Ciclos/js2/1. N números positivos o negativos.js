const prompt = require('prompt-sync')(); // Para leer datos desde consola

/*
Entrada:
- Un número N que indica cuántos números se van a leer.
- N números (pueden ser positivos, negativos o cero).

Proceso:
- Leer N números uno por uno usando un ciclo while.
- Para cada número, verificar si es positivo, negativo o neutro (cero).
- Mostrar el resultado correspondiente para cada número.

Salida:
- Para cada número, mostrar si es positivo, negativo o neutro.
*/


// Leer la cantidad de números a procesar
let N = parseInt(prompt('¿Cuántos números vas a ingresar? '));
let contador = 0;

while (contador < N) {
    // Leer el siguiente número
    let numero = parseInt(prompt(`Ingresa el número ${contador + 1}: `));

    // Verificar si es positivo, negativo o neutro
    if (numero > 0) {
        console.log(numero + ' es positivo');
    } else if (numero < 0) {
        console.log(numero + ' es negativo');
    } else {
        console.log(numero + ' es neutro');
    }

    contador++; // Incrementar el contador
}