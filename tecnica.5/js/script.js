//                                                                      BLOQUE 1: Ejercicios con Objetos Individuales

// 1. Serie de Fibonacci de un objeto número
function fibonacciSerie(objeto) {
    let n = objeto.numero;
    let a = 0;
    let b = 1;
    let serie = [];

    if (n >= 1) {
        serie.push(a);
    }
    if (n >= 2) {
        serie.push(b);
    }

    for (let i = 2; i < n; i++) {
        let nuevo = a + b;
        serie.push(nuevo);
        a = b;
        b = nuevo;
    }

    return serie;
}

function probarFibonacci() {
    let objeto = { "numero": 8 };
    let serie = fibonacciSerie(objeto);
    
    console.log(`Serie de Fibonacci: ${serie.join(", ")}`);
}
// probarFibonacci();

// 2. Divisores de un número (objeto)
function obtenerDivisores(objeto) {
    let numero = objeto.numero;
    let divisores = [];
    
    for (let i = 1; i <= numero; i++) {
        if (numero % i === 0) {
            divisores.push(i);
        }
    }
    return divisores;
}

function probarDivisores() {
    let objeto = { "numero": 12 };
    let divisores = obtenerDivisores(objeto);
    
    console.log(`Divisores de ${objeto.numero}: ${divisores.join(", ")}`);
}
// probarDivisores();

// 3. Suma de los divisores de un número
function sumarDivisores(objeto) {
    let numero = objeto.numero;
    let suma = 0;
    
    for (let i = 1; i <= numero; i++) {
        if (numero % i === 0) {
            suma += i;
        }
    }
    return suma;
}

function probarSumaDivisores() {
    let objeto = { "numero": 12 };
    let suma = sumarDivisores(objeto);
    
    console.log(`Suma de divisores del numero "${objeto.numero}" es ${suma}`);
}
// probarSumaDivisores();

// 4. Verificar si el número de un objeto es perfecto
function esPerfecto(objeto) {
    let numero = objeto.numero;
    let sumaDivisoresPropios = 0;
    
    for (let i = 1; i < numero; i++) {
        if (numero % i === 0) {
            sumaDivisoresPropios += i;
        }
    }
    
    return sumaDivisoresPropios === numero;
}

function probarEsPerfecto() {
    let objeto = { "numero": 6 };
    let perfecto = esPerfecto(objeto);
    
    if (perfecto) {
        console.log(`El número ${objeto.numero} es perfecto.`);
    } else {
        console.log(`El número ${objeto.numero} no es perfecto.`);
    }
}
// probarEsPerfecto();

// 5. Verificar si el número es primo
function esPrimo(objeto) {
    let numero = objeto.numero;
    
    if (numero <= 1) return false;
    
    for (let i = 2; i < numero; i++) {
        if (numero % i === 0) {
            return false;
        }
    }
    return true;
}

function probarEsPrimo() {
    let objeto = { "numero": 11 };
    let primo = esPrimo(objeto);
    
    if (primo) {
        console.log(`El número ${objeto.numero} es primo.`);
    } else {
        console.log(`El número ${objeto.numero} no es primo.`);
    }
}
// probarEsPrimo();

// 6. Invertir los dígitos de un número
function invertirNumero(objeto) {
    let numero = objeto.numero;
    let invertido = 0;

    let temp = Math.abs(numero);
    
    while (temp > 0) {
        let digito = temp % 10;
        invertido = invertido * 10 + digito;
        temp = Math.floor(temp / 10);
    }
    
    if (numero < 0) {
        return invertido * -1;
    }
    return invertido;
}

function probarInvertirNumero() {
    let objeto = { "numero": 1234 };
    let invertido = invertirNumero(objeto);
    
    console.log(`El número "${objeto.numero}" invertido: ${invertido}`);
}
// probarInvertirNumero();

// 7. Contar dígitos de un número
function contarDigitos(objeto) {
    let numero = objeto.numero;
    let contador = 0;
    
    if (numero === 0) return 1;

    let temp = Math.abs(numero);
    
    while (temp > 0) {
        temp = Math.floor(temp / 10);
        contador++;
    }
    return contador;
}

function probarContarDigitos() {
    let objeto = { "numero": 9876 };
    let digitos = contarDigitos(objeto);
    
    console.log(`El número ${objeto.numero} tiene ${digitos} dígitos.`);
}
// probarContarDigitos();

// 8. Factorial de un número
function factorialNumero(objeto) {
    let n = objeto.numero;
    let fact = 1;

    for (let i = 1; i <= n; i++) {
        fact *= i;
    }

    return fact;
}

function probarFactorial() {
    let objeto = { "numero": 5 };
    let fact = factorialNumero(objeto);
    
    console.log(`Factorial de ${objeto.numero} = ${fact}`);
}
// probarFactorial();

// 9. Sumas sucesivas
function sumasSucesivas(objeto) {
    let numero = objeto.numero;
    let veces = objeto.veces;
    let resultado = 0;

    for (let i = 0; i < veces; i++) {
        resultado += numero;
    }
    return resultado;
}

function probarSumasSucesivas() {
    let objeto = { "numero": 3, "veces": 4 };
    let resultado = sumasSucesivas(objeto);
    
    console.log(`Al sumar el numero ${objeto.numero}, ${objeto.veces} veces el resultado = ${resultado}`);
}
// probarSumasSucesivas();

// 10. Restas sucesivas
function restasSucesivas(objeto) {
    let numero = objeto.numero;
    let numero2 = objeto.numero2;
    let resultado = numero;

    while (resultado >= numero2) {
        resultado -= numero2;
    }
    
    return resultado;
}

function probarRestasSucesivas() {
    let objeto = { "numero": 15, "numero2": 4 };
    let resultado = restasSucesivas(objeto);
    
    console.log(`Resultado final: ${resultado}`);
}
// probarRestasSucesivas();

//                                                                      BLOQUE 2: Colección de Objetos (Listas de Números)


// 1. Serie de Fibonacci para varios objetos
function fibonacciArreglo(numeros) {
    for (let i = 0; i < numeros.length; i++) {
        let objeto = numeros[i];
        let serie = fibonacciSerie(objeto);
        console.log(`${objeto.numero} → ${serie.join(", ")}`);
    }
}

function probarFibonacciArreglo() {
    let numeros = [
        { "numero": 5 },
        { "numero": 8 },
        { "numero": 10 }
    ];
    
    fibonacciArreglo(numeros);
}
// probarFibonacciArreglo();

// 2. Divisores de varios objetos
function divisoresArreglo(numeros) {
    for (let i = 0; i < numeros.length; i++) {
        let objeto = numeros[i];
        let divisores = obtenerDivisores(objeto);
        console.log(`${objeto.numero} → ${divisores.join(", ")}`);
    }
}

function probarDivisoresArreglo() {
    let numeros = [
        { "numero": 6 },
        { "numero": 10 },
        { "numero": 15 }
    ];
    
    divisoresArreglo(numeros);
}
// probarDivisoresArreglo();

// 3. Suma de divisores de varios objetos
function sumaDivisoresArreglo(numeros) {
    for (let i = 0; i < numeros.length; i++) {
        let objeto = numeros[i];
        let suma = sumarDivisores(objeto);
        console.log(`${objeto.numero} → ${suma}`);
    }
}

function probarSumaDivisoresArreglo() {
    let numeros = [
        { "numero": 6 },
        { "numero": 12 },
        { "numero": 28 }
    ];
    
    sumaDivisoresArreglo(numeros);
}
// probarSumaDivisoresArreglo();

// 4. Detectar números perfectos
function perfectosArreglo(numeros) {
    let perfectosEncontrados = [];
    
    for (let i = 0; i < numeros.length; i++) {
        let objeto = numeros[i];
        if (esPerfecto(objeto)) {
            perfectosEncontrados.push(objeto.numero);
        }
    }
    console.log(`Números perfectos: ${perfectosEncontrados.join(", ")}`);
}

function probarPerfectosArreglo() {
    let numeros = [
        { "numero": 6 },
        { "numero": 10 },
        { "numero": 28 },
        { "numero": 30 }
    ];
    
    perfectosArreglo(numeros);
}
// probarPerfectosArreglo();

// 5. Números primos en una lista de objetos
function primosArreglo(numeros) {
    let primosEncontrados = [];
    
    for (let i = 0; i < numeros.length; i++) {
        let objeto = numeros[i];
        if (esPrimo(objeto)) {
            primosEncontrados.push(objeto.numero);
        }
    }
    console.log(`Primos: ${primosEncontrados.join(", ")}`);
}

function probarPrimosArreglo() {
    let numeros = [
        { "numero": 5 },
        { "numero": 6 },
        { "numero": 7 },
        { "numero": 8 },
        { "numero": 11 }
    ];
    
    primosArreglo(numeros);
}
// probarPrimosArreglo();

// 6. Invertir los números de varios objetos
function invertirNumerosArreglo(numeros) {
    for (let i = 0; i < numeros.length; i++) {
        let objeto = numeros[i];
        let invertido = invertirNumero(objeto);
        console.log(`${objeto.numero} → ${invertido}`);
    }
}

function probarInvertirNumerosArreglo() {
    let numeros = [
        { "numero": 123 },
        { "numero": 456 },
        { "numero": 780 }
    ];
    
    invertirNumerosArreglo(numeros);
}
// probarInvertirNumerosArreglo();

// 7. Contar dígitos de varios objetos
function contarDigitosArreglo(numeros) {
    for (let i = 0; i < numeros.length; i++) {
        let objeto = numeros[i];
        let digitos = contarDigitos(objeto);
        console.log(`${objeto.numero} → ${digitos} dígitos`);
    }
}

function probarContarDigitosArreglo() {
    let numeros = [
        { "numero": 45 },
        { "numero": 678 },
        { "numero": 12345 }
    ];
    
    contarDigitosArreglo(numeros);
}
// probarContarDigitosArreglo();

// 8. Factorial de varios objetos
function factorialArreglo(numeros) {
    for (let i = 0; i < numeros.length; i++) {
        let objeto = numeros[i];
        let fact = factorialNumero(objeto);
        console.log(`${objeto.numero}! = ${fact}`);
    }
}

function probarFactorialArreglo() {
    let numeros = [
        { "numero": 3 },
        { "numero": 4 },
        { "numero": 5 }
    ];
    
    factorialArreglo(numeros);
}
// probarFactorialArreglo();

// 9. Sumas sucesivas en varios objetos
function sumasSucesivasArreglo(numeros) {
    for (let i = 0; i < numeros.length; i++) {
        let objeto = numeros[i];
        let resultado = sumasSucesivas(objeto);
        console.log(`${objeto.numero} x ${objeto.veces} = ${resultado}`);
    }
}

function probarSumasSucesivasArreglo() {
    let numeros = [
        { "numero": 2, "veces": 4 },
        { "numero": 3, "veces": 4 },
        { "numero": 4, "veces": 4 }
    ];
    
    sumasSucesivasArreglo(numeros);
}
// probarSumasSucesivasArreglo();

// 10. Restas sucesivas en varios objetos
function restasSucesivasArreglo(numeros) {
    for (let i = 0; i < numeros.length; i++) {
        let objeto = numeros[i];
        let resultado = restasSucesivas(objeto);
        console.log(`${objeto.numero} → ${resultado}`);
    }
}

function probarRestasSucesivasArreglo() {
    let numeros = [
        { "numero": 15, "numero2": 4 },
        { "numero": 22, "numero2": 4 },
        { "numero": 30, "numero2": 4 }
    ];
    
    restasSucesivasArreglo(numeros);
}
// probarRestasSucesivasArreglo();