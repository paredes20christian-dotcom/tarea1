/*
    Clasificación de números en un arreglo

    Boceto:
    Entrada: Un arreglo de números.
    Proceso: Recorrer el arreglo y clasificar cada número como positivo, negativo o neutro.
    Salida: Mostrar en consola la clasificación de cada número.
*/

// ----- Entrada -----
const numeros = [4, -2, 0, 7, -9]; // Arreglo de números

// ----- Proceso y Salida -----
for (let i = 0; i < numeros.length; i++) {
    const numero = numeros[i]; // Tomamos el número actual

    // Clasificamos el número y mostramos el resultado
    if (numero > 0) {
        console.log(numero + " es positivo"); // Salida si es positivo
    } else if (numero < 0) {
        console.log(numero + " es negativo"); // Salida si es negativo
    } else {
        console.log(numero + " es neutro"); // Salida si es neutro
    }
}