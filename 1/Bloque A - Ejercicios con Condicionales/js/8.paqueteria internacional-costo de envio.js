const prompt = require('prompt-sync')(); // Usamos prompt-sync para entrada por consola

/*
Paquetería internacional – costo de envío

Este programa calcula el costo de envío internacional según el peso del paquete y la zona de destino.
Restricción: El peso debe ser menor o igual a 5 kg.

Zonas y costos por kg:
1. América del Norte: $100 por kg
2. América Central: $120 por kg
3. América del Sur: $150 por kg
4. Europa: $60 por kg
5. Asia: $200 por kg
*/

// Solicitar datos al usuario

// Entrada
const peso = parseFloat(prompt('Ingrese el peso del paquete en kg (máx 5 kg): '));
console.log('Zonas disponibles:');
console.log('1. América del Norte');
console.log('2. América Central');
console.log('3. América del Sur');
console.log('4. Europa');
console.log('5. Asia');
const zona = prompt('Ingrese el nombre de la zona de destino: ');

// Proceso
let costoPorKg = 0;

// Verificar restricción de peso
if (peso > 5 || peso <= 0) {
    console.log('El peso debe ser mayor a 0 y menor o igual a 5 kg.');
} else {
    // Determinar el costo por kg según la zona
    if (zona.toLowerCase() === 'américa del norte') {
        costoPorKg = 100;
    } else if (zona.toLowerCase() === 'américa central') {
        costoPorKg = 120;
    } else if (zona.toLowerCase() === 'américa del sur') {
        costoPorKg = 150;
    } else if (zona.toLowerCase() === 'europa') {
        costoPorKg = 60;
    } else if (zona.toLowerCase() === 'asia') {
        costoPorKg = 200;
    } else {
        console.log('Zona no válida.');
    }

    // Salida
    if (costoPorKg > 0) {
        const costoEnvio = peso * costoPorKg;
        console.log(`Costo envío: $${costoEnvio}`);
    }
}