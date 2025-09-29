const prompt = require('prompt-sync')(); // Para leer datos desde consola

/*
Banco XYZ – aumento de crédito para N clientes

Boceto:
Entrada:
- Número de clientes (N)
- Para cada cliente:
    - Tipo de tarjeta (1, 2, 3 u otro)
    - Crédito actual

Proceso:
- Para cada cliente, calcular el nuevo crédito según el tipo de tarjeta:
    - Tipo 1: aumento del 25%
    - Tipo 2: aumento del 35%
    - Tipo 3: aumento del 40%
    - Otro: aumento del 50%

Salida:
- Mostrar el nuevo crédito para cada cliente
*/


// Leer cantidad de clientes
let N = parseInt(prompt("Ingrese el número de clientes: "));
let contador = 1;

while (contador <= N) {
    // Leer tipo de tarjeta y crédito actual
    let tipo = parseInt(prompt(`Cliente ${contador} - Ingrese tipo de tarjeta (1, 2, 3 u otro): `));
    let credito = parseFloat(prompt(`Cliente ${contador} - Ingrese crédito actual: `));

    // Calcular porcentaje de aumento según tipo de tarjeta
    let porcentaje = 0;
    if (tipo === 1) {
        porcentaje = 0.25;
    } else if (tipo === 2) {
        porcentaje = 0.35;
    } else if (tipo === 3) {
        porcentaje = 0.40;
    } else {
        porcentaje = 0.50;
    }

    // Calcular nuevo crédito
    let nuevoCredito = credito + (credito * porcentaje);

    // Mostrar resultado
    console.log(`Cliente ${contador} - Nuevo crédito: $${nuevoCredito.toFixed(2)}`);

    contador++; // Siguiente cliente
}