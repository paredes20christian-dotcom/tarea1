/*
Boceeto:
Entrada: N (cantidad de números), seguido de N números (cada uno representa un día de la semana)
Proceso: Para cada número, mostrar el día de la semana correspondiente (1=Lunes, 2=Martes, ..., 7=Domingo)
Salida: N líneas con el nombre del día correspondiente

Ejemplo:
Entrada:
3
1
4
7
Salida:
Lunes
Jueves
Domingo
*/

// Array con los días de la semana
const diasSemana = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"];

// Pedir al usuario la cantidad de números
let N = parseInt(prompt("¿Cuántos números vas a ingresar?"));

// Inicializar contador
let contador = 0;

// Usar while para leer N números
while (contador < N) {
    // Leer un número
    let numero = parseInt(prompt("Ingresa un número del 1 al 7:"));

    // Verificar si el número está en el rango válido
    if (numero >= 1 && numero <= 7) {
        // Mostrar el día correspondiente
        alert(diasSemana[numero - 1]);
    } else {
        // Mostrar mensaje de error si el número no es válido
        alert("Número fuera de rango. Ingresa un número entre 1 y 7.");
    }

    // Incrementar el contador
    contador++;
}