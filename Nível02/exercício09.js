function celsiusParaFahrenheit(celsius) {
    let fahrenheit = celsius * 9 / 5 + 32;
    return fahrenheit;
}

let resultado = celsiusParaFahrenheit(30);
console.log(resultado);