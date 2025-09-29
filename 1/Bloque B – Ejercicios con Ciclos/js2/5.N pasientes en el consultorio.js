let prompt = require('prompt-sync')(); // Para leer datos por consola

/*
Entrada:
- Número de pacientes (N)
- Para cada paciente, número de cita

Proceso:
- Para cada paciente, leer el número de cita
- Calcular el costo según la tabla:
    1 a 3 → $200
    4 a 5 → $150
    6 a 8 → $100
    9 en adelante → $50
- Sumar el costo al acumulado
- Mostrar el costo y acumulado para cada paciente

Salida:
- Para cada paciente: "Costo cita X: $Y – Acumulado: $Z"
*/


let N = parseInt(prompt("Ingrese el número de pacientes: "));
let acumulado = 0;
let contador = 1;

while (contador <= N) {
    let cita = parseInt(prompt(`Paciente ${contador} - Ingrese número de cita: `));
    let costo = 0;

    // Determinar el costo según el número de cita
    if (cita >= 1 && cita <= 3) {
        costo = 200;
    } else if (cita >= 4 && cita <= 5) {
        costo = 150;
    } else if (cita >= 6 && cita <= 8) {
        costo = 100;
    } else if (cita >= 9) {
        costo = 50;
    } else {
        console.log("Número de cita inválido.");
        continue; // Salta al siguiente paciente
    }

    acumulado += costo;

    // Mostrar resultado para el paciente actual
    console.log(`Costo cita ${cita}: $${costo} – Acumulado: $${acumulado}`);

    contador++;
}