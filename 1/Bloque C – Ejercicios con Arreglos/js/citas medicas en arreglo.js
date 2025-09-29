/*
Boceto Entrada-Proceso-Salida:

Entrada:
- Un arreglo con los números de cita de varios pacientes, por ejemplo: [1, 5, 9]

Proceso:
- Para cada número de cita, determinar el costo según la siguiente lógica:
    * Primera cita: $200
    * Citas 2 a 5: $150 cada una
    * Citas 6 en adelante: $50 cada una
- Calcular el acumulado sumando el costo de cada cita procesada.

Salida:
- Mostrar para cada cita: "Cita X: $Y – Acumulado: $Z"
*/

// Entrada: arreglo de números de cita
var citas = [1, 5, 9];

// Variables para el acumulado
var acumulado = 0;

// Recorrer el arreglo de citas
for (var i = 0; i < citas.length; i++) {
        var numeroCita = citas[i];
        var costo = 0;

        // Determinar el costo según el número de cita
        if (numeroCita === 1) {
                costo = 200;
        } else if (numeroCita >= 2 && numeroCita <= 5) {
                costo = 150;
        } else {
                costo = 50;
        }

        // Sumar al acumulado
        acumulado += costo;

        // Mostrar el resultado de la cita actual
        console.log("Cita " + numeroCita + ": $" + costo + " – Acumulado: $" + acumulado);
}