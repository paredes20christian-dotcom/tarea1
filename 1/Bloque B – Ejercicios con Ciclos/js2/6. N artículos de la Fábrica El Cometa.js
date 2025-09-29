// Boceto:
// Entrada: N (cantidad de artículos), para cada artículo: clave (1-6), materia prima (MP)
// Proceso: Calcular mano de obra, gastos de fabricación, costo de producción y precio de venta según clave
// Salida: Mostrar precio de venta para cada artículo

// Por simplicidad, usamos prompt para entrada (puedes adaptar a HTML o Node.js según necesidad)
let N = parseInt(prompt("Ingrese la cantidad de artículos a procesar:"));
let contador = 1;

while (contador <= N) {
    // Entrada de datos
    let clave = parseInt(prompt(`Artículo ${contador}: Ingrese la clave (1-6):`));
    let mp = parseFloat(prompt(`Artículo ${contador}: Ingrese el costo de materia prima:`));

    // Proceso: Determinar porcentajes según clave
    let manoObra = 0;
    let gastosFabricacion = 0;

    // Asignar porcentajes según clave
    switch (clave) {
        case 1:
            manoObra = mp * 0.80;
            gastosFabricacion = mp * 0.28;
            break;
        case 2:
            manoObra = mp * 0.85;
            gastosFabricacion = mp * 0.30;
            break;
        case 3:
            manoObra = mp * 0.75;
            gastosFabricacion = mp * 0.35;
            break;
        case 4:
            manoObra = mp * 0.75;
            gastosFabricacion = mp * 0.28;
            break;
        case 5:
            manoObra = mp * 0.80;
            gastosFabricacion = mp * 0.30;
            break;
        case 6:
            manoObra = mp * 0.85;
            gastosFabricacion = mp * 0.35;
            break;
        default:
            alert("Clave inválida. Se usará clave 3 por defecto.");
            manoObra = mp * 0.75;
            gastosFabricacion = mp * 0.35;
    }

    // Calcular costo de producción y precio de venta
    let costoProduccion = mp + manoObra + gastosFabricacion;
    let precioVenta = costoProduccion * 1.45; // 45% de utilidad

    // Salida
    alert(`Artículo ${contador}:\nCosto de producción: $${costoProduccion.toFixed(2)}\nPrecio de venta: $${precioVenta.toFixed(2)}`);

    contador++; // Siguiente artículo
}