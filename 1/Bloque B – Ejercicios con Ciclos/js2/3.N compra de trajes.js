/*
Ejercicio: N compras de trajes
Entrada: cantidad de trajes (N) y precio de cada traje
Proceso: calcular el descuento según el precio de cada traje
Salida: mostrar el precio final de cada traje después del descuento
*/

// Boceto:
// Entrada: N (número de trajes), precios de cada traje
// Proceso: para cada traje, aplicar descuento (15% si >2500, 8% si ≤2500)
// Salida: mostrar precio final de cada traje

// Código principiante usando while

// Pedir al usuario la cantidad de trajes
let N = parseInt(prompt("¿Cuántos trajes vas a comprar?"));
let contador = 1;

while (contador <= N) {
    // Leer el precio del traje
    let precio = parseFloat(prompt("Precio del traje #" + contador + ":"));
    let descuento = 0;

    // Calcular el descuento
    if (precio > 2500) {
        descuento = precio * 0.15;
    } else {
        descuento = precio * 0.08;
    }

    // Calcular el precio final
    let precioFinal = precio - descuento;

    // Mostrar el resultado
    alert("Precio final del traje #" + contador + ": $" + precioFinal.toFixed(2));

    contador = contador + 1;
}