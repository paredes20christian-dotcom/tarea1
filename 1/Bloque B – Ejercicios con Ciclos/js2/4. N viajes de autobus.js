const prompt = require('prompt-sync')(); // Para leer datos por consola

/*
Boceto:

Entrada:
- Número de viajes (N)
- Por cada viaje:
    - Tipo de autobús (A, B o C)
    - Distancia en km
    - Cantidad de personas

Proceso:
- Para cada viaje:
    - Determinar tarifa por km/persona según tipo de autobús
    - Si personas < 20, usar 20 personas para el cálculo
    - Calcular costo total: tarifa * distancia * personas
    - Calcular costo por persona: costo total / cantidad real de personas

Salida:
- Para cada viaje:
    - Mostrar costo total y costo por persona
*/

// Código principiante usando while y comentarios


let N = parseInt(prompt("Ingrese el número de viajes: "));
let viaje = 1;

while (viaje <= N) {
    // Leer datos del viaje
    let tipo = prompt(`Viaje ${viaje} - Ingrese tipo de autobús (A, B o C): `).toUpperCase();
    let distancia = parseFloat(prompt(`Viaje ${viaje} - Ingrese distancia en km: `));
    let personas = parseInt(prompt(`Viaje ${viaje} - Ingrese cantidad de personas: `));

    // Determinar tarifa por tipo de autobús
    let tarifa = 0;
    if (tipo === 'A') {
        tarifa = 2.0;
    } else if (tipo === 'B') {
        tarifa = 2.5;
    } else if (tipo === 'C') {
        tarifa = 3.0;
    } else {
        console.log("Tipo de autobús inválido. Se usará tipo A por defecto.");
        tarifa = 2.0;
    }

    // Si hay menos de 20 personas, cobrar como si fueran 20
    let personasCobradas = personas < 20 ? 20 : personas;

    // Calcular costo total y costo por persona
    let costoTotal = tarifa * distancia * personasCobradas;
    let costoPorPersona = costoTotal / personas;

    // Mostrar resultados
    console.log(`Costo total: $${costoTotal.toFixed(2)} – Costo por persona: $${costoPorPersona.toFixed(2)}`);

    viaje = viaje + 1; // Siguiente viaje
}
