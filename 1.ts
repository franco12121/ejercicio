// Ejercicio 1: Programa que saluda
const nombre: string = "Nacho";

console.log(`Hola, ${nombre}`);

// Ejercicio 2: Suma de 118 y 56
const suma1: number = 118 + 56;
console.log(`Resultado Ej 2: ${suma1}`);

// Ejercicio 3: Suma de 12345 y 67890
const suma2: number = 12345 + 67890;
console.log(`Resultado Ej 3: ${suma2}`);

// Ejercicio 4: Producto (multiplicación) de 12 y 13
const producto: number = 12 * 13;
console.log(`Resultado Ej 4: ${producto}`);

// Ejercicio 5: Diferencia (resta) entre 321 y 213
const resta: number = 321 - 213;
console.log(`Resultado Ej 5: ${resta}`);

// Ejercicio 6: División de 301 entre 3
// Usamos Math.floor si queremos el resultado entero, o directo para decimales
const division: number = 301 / 3;
console.log(`Resultado Ej 6: ${division}`);

// Ejercicio 7: Resto (módulo) de la división de 301 entre 3
const resto: number = 301 % 3;
console.log(`Resultado Ej 7: ${resto}`);

// Ejercicio 8: Operación combinada -2 + 3 * 5
// El orden de prioridad es primero la multiplicación
const operacion1: number = -2 + 3 * 5;
console.log(`Resultado Ej 8: ${operacion1}`);

// Ejercicio 9: Operación con paréntesis (20+5) % 6
// Primero se resuelve el paréntesis, luego el resto
const operacion2: number = (20 + 5) % 6;
console.log(`Resultado Ej 9: ${operacion2}`);
// --- OPERACIONES COMBINADAS ---

// Ejercicio 10: 15 + (-30 / 10) = 15 - 3 = 12
const res10: number = 15 + -5 * 6 / 10;
console.log("Ejercicio 10:", res10);

// Ejercicio 11: 2 + (2 * 2) - 0 = 6
const res11: number = 2 + 10 / 5 * 2 - 7 % 1;
console.log("Ejercicio 11:", res11);


// --- DECLARACIÓN DE VARIABLES ---

// Ejercicio 12: Declaración simple de tres variables
let n1: number;
let n2: number;
let n3: number;

// Ejercicio 13: Declaración en una sola línea con valores iniciales
let num1: number = 10, num2: number = 20, num3: number = 30;


// --- CÁLCULOS CON VARIABLES ---

// Ejercicio 14: Producto de 121 y 132
let v14a: number = 121, v14b: number = 132;
console.log("Ejercicio 14:", v14a * v14b);

// Ejercicio 15: Suma de 285 y 1396
let v15a: number = 285, v15b: number = 1396;
console.log("Ejercicio 15:", v15a + v15b);

// 50: Igualdad y Mayoría
let n50a: number = 10, n50b: number = 20;
if (n50a === n50b) console.log("Son iguales");
else console.log("El mayor es: " + (n50a > n50b ? n50a : n50b));

// 51: Estilo Yoda (Constante a la izquierda)
if (10 === n50a) console.log("Es diez");

// 55: Valor absoluto con operador condicional (ternario)
let numAbs: number = -45;
let absoluto = (numAbs >= 0) ? numAbs : -numAbs;
console.log(`El valor absoluto de ${numAbs} es ${absoluto}`);

// 56: Menor de dos números (ternario)
let number: number = 5, numbe: number = 8;
let menor = (num1 < num2) ? num1 : num2;
console.log(`El menor es ${menor}`);

// 57: Nombres de números con Switch
let numSwitch: number = 3;
switch (numSwitch) {
    case 1: console.log("uno"); break;
    case 2: console.log("dos"); break;
    case 3: console.log("tres"); break;
    case 4: console.log("cuatro"); break;
    case 5: console.log("cinco"); break;
    default: console.log("Número fuera de rango");
}

// 58 y 61: Identificar caracteres
let caracter: string = "."; 
// Versión Switch (58)
switch (caracter) {
    case ".": case ",": case ";": case ":": console.log("Puntuación"); break;
    case "0": case "1": case "2": case "3": case "4": 
    case "5": case "6": case "7": case "8": case "9": console.log("Cifra"); break;
}
// Versión If (61) - Más eficiente para rangos
if (caracter >= "0" && caracter <= "9") {
    console.log("Es una cifra numérica");
}
// 63: Contraseña (Simulada, en TS usaríamos un bucle que espere input)
let clave: number = 0;
while (clave !== 1111) {
    // Aquí iría el prompt para el usuario
    clave = 1111; // Forzamos salida para el ejemplo
}

// 67: Números del 1 al 10
let i: number = 1;
while (i <= 10) {
    console.log(i);
    i++;
}

// 68: Pares del 26 al 10 (descendente)
let j: number = 26;
while (j >= 10) {
    if (j % 2 === 0) console.log(j);
    j--;
}

// 69: Contador de cifras
let nCifras: number = 12345;
let contador: number = 0;
let temp: number = nCifras;
while (temp >= 1) {
    temp = temp / 10;
    contador++;
}
console.log(`${nCifras} tiene ${contador} cifras.`);
let secreto: number = 7;
let intentos: number = 3;
let acerto: boolean = false;

while (intentos > 0 && !acerto) {
    let respuesta: number = 7; // Simulamos que el usuario teclea 7
    if (respuesta === secreto) {
        console.log("¡Exacto!");
        acerto = true;
    } else {
        intentos--;
        console.log(`Fallo. Te quedan ${intentos} intentos.`);
    }
}