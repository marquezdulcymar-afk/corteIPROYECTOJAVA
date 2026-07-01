const nombre = prompt ("Ingrese el nombre del cliente:")
const edad  = prompt ("ingrese la edad del cliente:")
const email = prompt ("ingrese el email del cliente:")

const cliente = {
    nombre: nombre,
    edad: edad,
    email: email
};
alert("Datos del cliente:\n" +
      "Nombre: " + cliente.nombre + "\n" +
      "Edad: " + cliente.edad + "\n" +
      "Correo: " + cliente.email);
      