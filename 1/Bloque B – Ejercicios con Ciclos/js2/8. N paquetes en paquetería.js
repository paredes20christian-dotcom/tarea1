const prompt = require('prompt-sync')(); // Para entrada por consola

/*
Boceto:
Entrada:
- Número de paquetes (N)
- Para cada paquete: peso (kg) y zona de destino

Proceso:
- Validar que el peso ≤ 5 kg
- Calcular costo según zona:
    * América: $100 por kg
    * Europa: $60 por kg
    * Asia: $40 por kg
- Sumar y mostrar el costo de cada paquete

Salida:
- Para cada paquete: "Costo envío: $XXX"
*/


let N = parseInt(prompt("¿Cuántos paquetes desea enviar? "));
let contador = 1;

while (contador <= N) {
    console.log(`\nPaquete ${contador}:`);
    let peso = parseFloat(prompt("Ingrese el peso (kg): "));
    if (peso > 5) {
        console.log("Error: El peso no puede exceder 5 kg.");
        continue; // Salta al siguiente paquete sin aumentar el contador
    }
    let zona = prompt("Ingrese la zona de destino (America/Europa/Asia): ").toLowerCase();
    let costoPorKg = 0;

    // Determina el costo por kg según la zona
    if (zona === "america") {
        costoPorKg = 100;
    } else if (zona === "europa") {
        costoPorKg = 60;
    } else if (zona === "asia") {
        costoPorKg = 40;
    } else {
        console.log("Zona inválida.");
        continue; // Salta al siguiente paquete sin aumentar el contador
    }

    let costoEnvio = peso * costoPorKg;
    console.log(`Costo envío: $${costoEnvio}`);
    contador++; // Solo aumenta si el paquete fue válido
}