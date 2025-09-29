/*
Programa para calcular el costo total de lápices en N pedidos.
Entrada: cantidad de pedidos (N) y cantidad de lápices por pedido.
Proceso: multiplicar la cantidad de lápices por el precio unitario.
Salida: mostrar el costo total de cada pedido.
*/

const precioLapiz = 0.85; // Precio unitario de cada lápiz

// Entrada
let N = 2; // Número de pedidos
let pedidos = [1200, 800]; // Cantidad de lápices por pedido

// Proceso y salida
let i = 0;
while (i < N) {
    let cantidad = pedidos[i]; // Obtener cantidad de lápices del pedido actual
    let costo = cantidad * precioLapiz; // Calcular costo total
    console.log(`Pedido ${i + 1}: $${costo}`); // Mostrar resultado
    i = i + 1; // Siguiente pedido
}