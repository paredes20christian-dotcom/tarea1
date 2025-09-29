// Datos de los viajes: cada viaje es un arreglo con [tipo, km, personas]
const viajes = [
    ["A", 100, 15],
    ["C", 50, 30]
];

// Función para calcular el costo total según el tipo de autobús y los km
function calcularCostoTotal(tipo, km) {
    let costoPorKm = 0;
    // Definir el costo por km según el tipo de autobús
    if (tipo === "A") {
        costoPorKm = 40;
    } else if (tipo === "B") {
        costoPorKm = 35;
    } else if (tipo === "C") {
        costoPorKm = 30;
    }
    // Calcular el costo total
    return costoPorKm * km;
}

// Recorrer el arreglo de viajes y mostrar los resultados
for (let i = 0; i < viajes.length; i++) {
    // Obtener los datos de cada viaje
    const tipo = viajes[i][0];
    const km = viajes[i][1];
    const personas = viajes[i][2];

    // Calcular el costo total del viaje
    const costoTotal = calcularCostoTotal(tipo, km);

    // Calcular el costo por persona
    const costoPorPersona = costoTotal / personas;

    // Mostrar los resultados
    console.log(
        `Viaje ${i + 1}: Costo total $${costoTotal} – Costo por persona $${costoPorPersona.toFixed(2)}`
    );
}