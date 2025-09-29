// Fábrica El Cometa – Precio de venta
// Boceto principal:
// 1. Entrada: clave (1-6), materia prima (MP)
// 2. Proceso: calcular mano de obra, gastos de fabricación, costo de producción, precio de venta
// 3. Salida: mostrar resultados

// --- Entrada ---
const clave = 3; // Cambia este valor entre 1 y 6 según el caso
const materiaPrima = 1000; // Cambia este valor según la materia prima

// --- Proceso ---
// Definir porcentajes según la clave
let porcentajeManoObra, porcentajeGastosFabricacion, porcentajePrecioVenta;

switch (clave) {
    case 1:
        porcentajeManoObra = 0.80;
        porcentajeGastosFabricacion = 0.28;
        porcentajePrecioVenta = 0.45;
        break;
    case 2:
        porcentajeManoObra = 0.85;
        porcentajeGastosFabricacion = 0.30;
        porcentajePrecioVenta = 0.50;
        break;
    case 3:
        porcentajeManoObra = 0.75;
        porcentajeGastosFabricacion = 0.35;
        porcentajePrecioVenta = 0.45;
        break;
    case 4:
        porcentajeManoObra = 0.75;
        porcentajeGastosFabricacion = 0.28;
        porcentajePrecioVenta = 0.50;
        break;
    case 5:
        porcentajeManoObra = 0.80;
        porcentajeGastosFabricacion = 0.30;
        porcentajePrecioVenta = 0.55;
        break;
    case 6:
        porcentajeManoObra = 0.85;
        porcentajeGastosFabricacion = 0.35;
        porcentajePrecioVenta = 0.60;
        break;
    default:
        console.log("Clave inválida. Debe ser un número entre 1 y 6.");
        return;
}

// Calcular valores
const manoObra = materiaPrima * porcentajeManoObra;
const gastosFabricacion = materiaPrima * porcentajeGastosFabricacion;
const costoProduccion = materiaPrima + manoObra + gastosFabricacion;
const precioVenta = costoProduccion * (1 + porcentajePrecioVenta);

// --- Salida ---
console.log("Materia Prima: $" + materiaPrima);
console.log("Mano de Obra: $" + manoObra);
console.log("Gastos de Fabricación: $" + gastosFabricacion);
console.log("Costo de Producción: $" + costoProduccion);
console.log("Precio de Venta: $" + precioVenta);