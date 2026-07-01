let inventario = [];
let continuar = true;

while (continuar) {
    let opcion = prompt("Seleccione una opción:\n1. Agregar producto\n2. Ver lista de productos\n3. Calcular valor total del inventario\n4. Salir");

    if (opcion === "1") {
        let nombre = prompt("Ingrese el nombre del producto:");
        let precio = Number(prompt("Ingrese el precio del producto:"));
        let cantidad = Number(prompt("Ingrese la cantidad del producto:"));

        let producto = { nombre: nombre, precio: precio, cantidad: cantidad };
        inventario.push(producto);
        alert("Producto agregado al inventario.");

    } else if (opcion === "2") {
        let lista = "Lista de productos:\n";
        for (let i = 0; i < inventario.length; i++) {
            lista += "Producto: " + inventario[i].nombre + ", Precio: $" + inventario[i].precio + ", Cantidad: " + inventario[i].cantidad + "\n";
        }
        alert(lista);

    } else if (opcion === "3") {
        let totalInventario = 0;
        for (let i = 0; i < inventario.length; i++) {
            totalInventario += (inventario[i].precio * inventario[i].cantidad);
        }
        alert("El valor total del inventario es: $" + totalInventario);

    } else if (opcion === "4") {
        continuar = false;
    }
}