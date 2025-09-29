const prompt = require('prompt-sync')(); // Importa prompt-sync para leer datos

/*
Ejercicio 3: Descuento en trajes

Boceto:
Entrada: Leer el precio del traje.
Proceso: Calcular el descuento según el precio.
         Si el precio es mayor a $2500, aplicar 15% de descuento.
         Si el precio es menor o igual a $2500, aplicar 8% de descuento.
Salida: Mostrar el precio final después del descuento.
*/

// Entrada: Leer el precio del traje desde el usuario
let precio = parseFloat(prompt("Ingrese el precio del traje: "));

// Proceso: Calcular el descuento
let descuento;
if (precio > 2500) {
    descuento = precio * 0.15; // 15% de descuento
} else {
    descuento = precio * 0.08; // 8% de descuento
}

// Calcular el precio final
let precioFinal = precio - descuento;

// Salida: Mostrar el precio final con dos decimales
console.log(`Precio final: $${precioFinal.toFixed(2)}`);