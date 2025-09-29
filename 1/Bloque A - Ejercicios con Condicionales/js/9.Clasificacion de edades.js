const prompt = require('prompt-sync')();

/*
Boceto:
Entrada: Leer la edad del usuario.
Proceso: Clasificar la edad según los rangos dados.
Salida: Mostrar la clasificación correspondiente.
*/

// Entrada
const edad = parseInt(prompt('Ingrese su edad: '));

// Proceso
let clasificacion = '';
if (edad >= 1 && edad <= 3) {
    clasificacion = 'Infante';
} else if (edad >= 4 && edad <= 13) {
    clasificacion = 'Niño';
} else if (edad >= 14 && edad <= 17) {
    clasificacion = 'Adolescente';
} else if (edad >= 18 && edad <= 35) {
    clasificacion = 'Joven';
} else if (edad >= 36 && edad <= 64) {
    clasificacion = 'Adulto';
} else if (edad >= 65) {
    clasificacion = 'Adulto mayor';
} else {
    clasificacion = 'Edad no válida';
}

// Salida
console.log(clasificacion);