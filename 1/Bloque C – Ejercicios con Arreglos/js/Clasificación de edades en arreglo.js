/*
Clasificación de edades en arreglo

Entrada:
Un arreglo con las edades de varias personas.
Ejemplo: [3, 15, 70]

Proceso:
Recorrer el arreglo con un ciclo for.
Para cada edad, determinar su categoría:
- Infante: 0-5 años
- Niño: 6-12 años
- Adolescente: 13-17 años
- Joven: 18-29 años
- Adulto: 30-59 años
- Adulto mayor: 60 años o más

Salida:
Mostrar cada edad junto con su categoría.
Ejemplo:
3 → Infante
15 → Adolescente
70 → Adulto mayor
*/

// Entrada
const edades = [3, 15, 70];

// Proceso y salida
for (let i = 0; i < edades.length; i++) {
    const edad = edades[i];
    let categoria = "";

    if (edad >= 0 && edad <= 5) {
        categoria = "Infante";
    } else if (edad >= 6 && edad <= 12) {
        categoria = "Niño";
    } else if (edad >= 13 && edad <= 17) {
        categoria = "Adolescente";
    } else if (edad >= 18 && edad <= 29) {
        categoria = "Joven";
    } else if (edad >= 30 && edad <= 59) {
        categoria = "Adulto";
    } else if (edad >= 60) {
        categoria = "Adulto mayor";
    } else {
        categoria = "Edad inválida";
    }

    console.log(`${edad} → ${categoria}`);
}