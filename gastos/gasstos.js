let categorias = ["Salarios", "Servicios", "Alquiler", "Otros"];
let gastos = []; 
let total = 0; 
let mensajeDetalle = "";  

// Bucle
for (let i = 0; i < categorias.length; i++) {
    
    let monto = Number(prompt("Ingrese el gasto en " + categorias[i] + ":"));
    
    gastos.push(monto);      
    total = total + monto;
mensajeDetalle = mensajeDetalle + "Gasto en " + categorias[i] + ": " + monto + "\n";
}

alert(mensajeDetalle + "El total de gastos mensuales es: $" + total);

