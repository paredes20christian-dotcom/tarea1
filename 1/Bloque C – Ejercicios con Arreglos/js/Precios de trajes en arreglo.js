/*
    Programa: Calcular precios finales de trajes aplicando descuento.
    Descuento:
        - Si el precio es mayor o igual a $2500, el descuento es del 15%
        - Si el precio es menor a $2500, el descuento es del 8%
*/

// Arreglo con los precios de los trajes
var precios = [3000, 2000];

// Recorrer el arreglo de precios
for (var i = 0; i < precios.length; i++) {
    var precioOriginal = precios[i];
    var descuento = 0;

    // Determinar el descuento según el precio
    if (precioOriginal >= 2500) {
        descuento = 0.15; // 15%
    } else {
        descuento = 0.08; // 8%
    }

    // Calcular el precio final
    var precioFinal = precioOriginal - (precioOriginal * descuento);

    // Mostrar el resultado
    console.log("Traje " + (i + 1) + ": $" + precioFinal.toFixed(0));
}