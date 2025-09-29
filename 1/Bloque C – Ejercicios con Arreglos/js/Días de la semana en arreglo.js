/*
Boceto:
Entrada: Un arreglo de números (1-7)
Proceso: Recorrer el arreglo y mostrar el día correspondiente o "Error" si el número no es válido
Salida: Mostrar en consola el número y el día correspondiente o "Error"
*/

// Arreglo de entrada
const numeros = [1, 3, 7, 9];

// Arreglo con los días de la semana (índice 0 = Lunes, índice 6 = Domingo)
const diasSemana = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"];

// Recorrer el arreglo de números
for (let i = 0; i < numeros.length; i++) {
    // Obtener el número actual
    const numero = numeros[i];

    // Verificar si el número está entre 1 y 7
    if (numero >= 1 && numero <= 7) {
        // Mostrar el número y el día correspondiente
        console.log(numero + " → " + diasSemana[numero - 1]);
    } else {
        // Mostrar error si el número no es válido
        console.log(numero + " → Error");
    }
}