// Boceto:
// Entrada: Un arreglo de tuplas (clave, materia prima)
// Proceso: Calcular el precio de venta (PV) de cada artículo según la clave
//          Si clave == 1, PV = materia_prima * 2.5
//          Si clave == 2, PV = materia_prima * 1.8
//          Si clave == 3, PV = materia_prima * 3.045
// Salida: Mostrar el número de artículo y su PV

// Ejemplo de entrada
let articulos = [
    [3, 1000],
    [1, 2000]
];

// Recorrer el arreglo y calcular el precio de venta
for (let i = 0; i < articulos.length; i++) {
    let clave = articulos[i][0];
    let materiaPrima = articulos[i][1];
    let precioVenta = 0;

    // Calcular el precio de venta según la clave
    if (clave === 1) {
        precioVenta = materiaPrima * 2.5;
    } else if (clave === 2) {
        precioVenta = materiaPrima * 1.8;
    } else if (clave === 3) {
        precioVenta = materiaPrima * 3.045;
    } else {
        // Si la clave no es válida, continuar con el siguiente artículo
        continue;
    }

    // Mostrar el resultado
    console.log(`Artículo ${i + 1}: PV = $${Math.round(precioVenta)}`);
}