/*
Boceto:
Entrada: Un arreglo con la cantidad de lápices por pedido.
Proceso: Para cada pedido, multiplicar la cantidad de lápices por el precio unitario ($0.85).
Salida: Mostrar el costo total de cada pedido.

Ejemplo:
Entrada: [1200, 800]
Salida:
Pedido 1: $1020
Pedido 2: $720
*/

// Entrada: arreglo con la cantidad de lápices por pedido
let pedidos = [1200, 800];

// Precio unitario de cada lápiz
let precioLapiz = 0.85;

// Proceso: recorrer el arreglo y calcular el costo de cada pedido
for (let i = 0; i < pedidos.length; i++) {
    let cantidad = pedidos[i]; // cantidad de lápices en el pedido
    let costo = cantidad * precioLapiz; // calcular el costo
    // Salida: mostrar el costo total de cada pedido
    console.log("Pedido " + (i + 1) + ": $" + costo);
}