// -----------------------------
// 1. Acceso a un sistema
// -----------------------------

// Pedimos usuario y contraseña
let usuario = prompt("Ingrese el nombre de usuario:");
let contraseña = prompt("Ingrese la contraseña:");

// Usamos el operador lógico && porque ambas condiciones deben cumplirse
if (usuario === "admin" && contraseña === "1234") {
    console.log("Acceso permitido");
} else {
    console.log("Acceso denegado");
}



// -----------------------------
// 2. Calcular precio de entradas al cine
// -----------------------------

let edad = parseInt(prompt("Ingrese su edad:"));
let estudiante = prompt("¿Es estudiante? (si/no)");

let precio;

// Condiciones según la edad
if (edad < 12) {
    precio = 5000;
} else if (edad <= 18) {
    precio = 8000;
} else {
    precio = 10000;
}

// Descuento del 20% si es estudiante
if (estudiante === "si") {
    precio = precio * 0.8;
}

console.log("El precio de la entrada es: " + precio);



// -----------------------------
// 3. Clasificación de números
// -----------------------------

let numero = parseInt(prompt("Ingrese un número entero"));

// Clasificar número
if (numero > 0) {
    console.log("Número positivo");
} else if (numero < 0) {
    console.log("Número negativo");
} else {
    console.log("Cero");
}

// Verificar si es par o impar
if (numero % 2 === 0) {
    console.log("El número es par");
} else {
    console.log("El número es impar");
}



// -----------------------------
// 4. Menú de cajero automático
// -----------------------------

let opcion = parseInt(prompt(
"Seleccione una opción:\n1. Consultar saldo\n2. Retirar dinero\n3. Depositar dinero\n4. Salir"
));

switch (opcion) {
    case 1:
        console.log("Consultando saldo...");
        break;

    case 2:
        console.log("Retirando dinero...");
        break;

    case 3:
        console.log("Depositando dinero...");
        break;

    case 4:
        console.log("Saliendo del sistema...");
        break;

    default:
        console.log("Opción inválida");
}



// -----------------------------
// 5. Sistema de calificaciones
// -----------------------------

let nota = parseInt(prompt("Ingrese la nota final:"));
let asistencia = parseInt(prompt("Ingrese el porcentaje de asistencia:"));

// Se usa && para verificar que ambas condiciones se cumplan
if (nota >= 60 && asistencia >= 80) {
    console.log("Aprobado");
} else {
    console.log("Reprobado");
}