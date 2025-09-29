/*
Boceto:
Entrada: Número de personas (N) y las edades de cada persona.
Proceso: Para cada edad, clasificar según el rango y mostrar la categoría.
Salida: Mostrar la categoría de cada persona.

Ejemplo:
Entrada:
N = 3
Edades: 2, 15, 70
Salida:
Persona 1: Infante
Persona 2: Adolescente
Persona 3: Adulto mayor
*/

// Pedir al usuario el número de personas
let N = parseInt(prompt("Ingrese el número de personas:"));

// Inicializar contador
let contador = 1;

// Usar ciclo while para leer las edades y mostrar la categoría
while (contador <= N) {
    // Leer la edad de la persona
    let edad = parseInt(prompt("Ingrese la edad de la persona " + contador + ":"));

    // Clasificar la edad
    let categoria = "";
    if (edad >= 1 && edad <= 3) {
        categoria = "Infante";
    } else if (edad >= 4 && edad <= 13) {
        categoria = "Niño";
    } else if (edad >= 14 && edad <= 17) {
        categoria = "Adolescente";
    } else if (edad >= 18 && edad <= 35) {
        categoria = "Joven";
    } else if (edad >= 36 && edad <= 64) {
        categoria = "Adulto";
    } else if (edad >= 65) {
        categoria = "Adulto mayor";
    } else {
        categoria = "Edad no válida";
    }

    // Mostrar la categoría
    console.log("Persona " + contador + ": " + categoria);

    // Incrementar el contador
    contador++;
}