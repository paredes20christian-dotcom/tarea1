/*
    Clasificación de edades
    Entrada: Leer una edad
    Proceso: Clasificar la edad según los rangos dados
    Salida: Mostrar la clasificación correspondiente
*/

// Entrada: Pedir al usuario que ingrese una edad
let edad = parseInt(prompt("Ingrese su edad:"));

// Proceso y salida: Clasificar y mostrar el resultado
if (edad >= 1 && edad <= 3) {
    console.log("Infante");
} else if (edad >= 4 && edad <= 13) {
    console.log("Niño");
} else if (edad >= 14 && edad <= 17) {
    console.log("Adolescente");
} else if (edad >= 18 && edad <= 35) {
    console.log("Joven");
} else if (edad >= 36 && edad <= 64) {
    console.log("Adulto");
} else if (edad >= 65) {
    console.log("Adulto mayor");
} else {
    // Si la edad es menor a 1 o no válida
    console.log("Edad no válida");
}