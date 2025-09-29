/*
Ejercicio 1: Número positivo o negativo

Boceto:
1. Pedir al usuario que ingrese un número.
2. Verificar si el número es mayor o igual a cero.
    - Si es así, mostrar que es positivo.
    - Si no, mostrar que es negativo.
*/

// Pedimos al usuario que ingrese un número
let numero = prompt("Ingrese un número:");

// Convertimos la entrada a número
numero = Number(numero);

// Verificamos si el número es positivo o negativo
if (numero >= 0) {
  // Si el número es mayor o igual a cero, es positivo
  alert(`El número ${numero} es positivo.`);
} else {
  // Si el número es menor que cero, es negativo
  alert(`El número ${numero} es negativo.`);
}