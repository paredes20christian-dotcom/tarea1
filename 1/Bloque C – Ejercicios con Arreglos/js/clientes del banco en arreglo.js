// Entrada: arreglo de tuplas (tipoTarjeta, creditoActual)
const clientes = [
    [2, 1000],
    [3, 1500]
];

// Proceso: calcular el nuevo límite de crédito según el tipo de tarjeta
// Supongamos que:
// Tipo 1: aumenta 20%
// Tipo 2: aumenta 35%
// Tipo 3: aumenta 40%

for (let i = 0; i < clientes.length; i++) {
    const tipoTarjeta = clientes[i][0];
    const creditoActual = clientes[i][1];
    let porcentajeAumento = 0;

    // Determinar el porcentaje de aumento según el tipo de tarjeta
    if (tipoTarjeta === 1) {
        porcentajeAumento = 0.20;
    } else if (tipoTarjeta === 2) {
        porcentajeAumento = 0.35;
    } else if (tipoTarjeta === 3) {
        porcentajeAumento = 0.40;
    }

    // Calcular el nuevo crédito
    const nuevoCredito = creditoActual + (creditoActual * porcentajeAumento);

    // Salida: mostrar el nuevo crédito de cada cliente
    console.log(`Cliente ${i + 1}: Nuevo crédito $${nuevoCredito}`);
}