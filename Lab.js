const prompt = require("prompt-sync")();


// Calculadora de propinas

function calculadorPropinas(total,porcentaje) {
    let propina = total * (porcentaje/100);
    let totalFinal = total + propina;

    return totalFinal;
}

let total = parseInt(prompt("Ingrese el total de la cuenta: "))
let porcentaje =parseInt(prompt("Ingrese el porcentaje de la propina: "))

console.log("Total que vas a pagar seran: ", calculadorPropinas(total,porcentaje));


// Validar contraseña 

function validarContraseña(contraseña){
    let tieneMayuscula = false;
    let tieneNumero = false;
    for (let i = 0; i < contraseña.length; i++) {
        const element = contraseña[i];
        if (element >= "A" && element <= "Z") {
            tieneMayuscula = true;
        }
        if (element >= "0" && element <= "9") {
            tieneNumero = true;
        }
    }
    return tieneMayuscula && tieneNumero && contraseña.length >= 8;
}

const contraseña =prompt("Ingrese su contraseña: ");
const resultado = validarContraseña(contraseña);
console.log(resultado);


// Busca un producto en inventario 

const inventario = [
    { nombre: "Camisa", precio: 20 },
    { nombre: "Zapatos", precio: 50 },
    { nombre: "Pantalón", precio: 35 },
    { nombre: "Chaqueta", precio: 80 },
    { nombre: "Medias", precio: 5 }
];

function buscarProducto(nombre,inventario) {
    for (let i = 0; i < inventario.length; i++) {
        const element = inventario[i];
        if (element.nombre.toLowerCase() == nombre.toLowerCase() ) {
            return element
        }
    }
    return null;
}

let productos = prompt("Que producto quieres encontrar? ")
let productoEncontrado = buscarProducto(productos,inventario);
console.log(productoEncontrado);


// Calcular promedio de notas

function calcularPromedio(notas) {
    let suma = 0;
    for (let i = 0; i < notas.length; i++) {
        suma += notas[i];
    }
    let promedio = suma / notas.length;
    return promedio.toFixed(2);
}

let entrada = prompt("Ingrese las notas separadas por comas: ");
let notas = entrada.split(",").map(Number);
console.log(calcularPromedio(notas));

// Filtrar usuarios por edad

function filtrarUsuarios(usuarios, edadMinima) {
    let usuariosFiltrados = [];

    for (let i = 0; i < usuarios.length; i++) {
        if (usuarios[i].edad >= edadMinima) {
            usuariosFiltrados.push(usuarios[i]);
        }
    }
    return usuariosFiltrados;
}
const usuarios = [
    { nombre: "Ana", edad: 25 },
    { nombre: "Juan", edad: 17 },
    { nombre: "Pedro", edad: 30 },
    { nombre: "María", edad: 18 }
];

let edadMinima = Number(prompt("Ingrese la edad mínima: "));

console.log(filtrarUsuarios(usuarios, edadMinima));

// Contador de palabras

function contarPalabras(texto) {
    let palabras = texto.split(" ");
    return palabras.length;
}
let texto = prompt("Ingrese un texto: ");
console.log("Cantidad de palabras:", contarPalabras(texto));

// Simulador de cajero automatico

function retirarDinero(saldo, monto) {
    if (monto <= saldo) {
        saldo -= monto;
        return "Nuevo saldo: $" + saldo;
    } else {
        return "Fondos insuficientes";
    }
}
let saldo = Number(prompt("Ingrese su saldo actual: "));
let monto = Number(prompt("Ingrese el monto a retirar: "));
console.log(retirarDinero(saldo, monto));

//Cambio de moneda

function convertirMoneda(monto, monedaDestino) {
    if (monedaDestino === "USD") {
        return (monto / 4000).toFixed(2) + " USD";
    } else if (monedaDestino === "EUR") {
        return (monto / 4500).toFixed(2) + " EUR";
    } else {
        return "Moneda no válida";
    }
}
let monto = Number(prompt("Ingrese el monto en COP: "));
let monedaDestino = prompt("Ingrese la moneda destino (USD o EUR): ").toUpperCase();
console.log(convertirMoneda(monto, monedaDestino));

