/*
Paquetes de paquetería en arreglo

Entrada: Un arreglo de tuplas (peso, zona)
Proceso: 
    - Para cada paquete, si el peso es menor o igual a 5 kg, calcular el costo según la zona.
    - Si el peso excede 5 kg, mostrar un error.
Salida: Mensaje con el costo o error para cada paquete.

Ejemplo de entrada:
const paquetes = [
    [4, "Europa"],
    [6, "Asia"]
];
*/

// Definir el arreglo de paquetes
const paquetes = [
    [4, "Europa"],
    [6, "Asia"]
];

// Definir los costos por zona
const costosPorZona = {
    "Europa": 60,
    "Asia": 80,
    "America": 50
};

// Recorrer el arreglo de paquetes
for (let i = 0; i < paquetes.length; i++) {
    const [peso, zona] = paquetes[i];
    // Verificar si el peso es válido
    if (peso <= 5) {
        // Calcular el costo
        const costo = peso * (costosPorZona[zona] || 0);
        if (costo > 0) {
            console.log(`Paquete ${i + 1}: Costo envío $${costo}`);
        } else {
            console.log(`Paquete ${i + 1}: Zona no válida`);
        }
    } else {
        // Mostrar error si excede el peso
        console.log(`Paquete ${i + 1}: Error, excede 5 kg`);
    }
}