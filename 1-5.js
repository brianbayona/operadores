// 1. Comparaciones básicas
console.log(10 > 5);
console.log(8 <= 8);
console.log(7 != "7");
console.log(4 === 4);
console.log(6 == "6");


// 2. Operadores lógicos
console.log((true && true) || false);
console.log((5 > 2) && (10 < 8));
console.log(!(4 === "4"));
console.log((3 <= 3) || (7 > 10));


// 3. Condicional simple
let temperatura = prompt("Ingrese la temperatura:");

if (temperatura >= 30) {
    console.log("Hace calor");
} else {
    console.log("Clima agradable");
}


// 4. Condicional múltiple
let velocidad = prompt("Ingrese la velocidad del vehículo:");

if (velocidad < 30) {
    console.log("Muy lento");
} else if (velocidad <= 60) {
    console.log("Velocidad moderada");
} else if (velocidad <= 100) {
    console.log("Rápido");
} else {
    console.log("Muy rápido");
}


// 5. Switch
let mes = parseInt(prompt("Ingrese un número del 1 al 12"));

switch (mes) {
    case 1:
        console.log("Enero");
        break;
    case 2:
        console.log("Febrero");
        break;
    case 3:
        console.log("Marzo");
        break;
    case 4:
        console.log("Abril");
        break;
    case 5:
        console.log("Mayo");
        break;
    case 6:
        console.log("Junio");
        break;
    case 7:
        console.log("Julio");
        break;
    case 8:
        console.log("Agosto");
        break;
    case 9:
        console.log("Septiembre");
        break;
    case 10:
        console.log("Octubre");
        break;
    case 11:
        console.log("Noviembre");
        break;
    case 12:
        console.log("Diciembre");
        break;
    default:
        console.log("Número inválido");
}