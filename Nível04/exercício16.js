function calcularDesconto(preco, percentual) {
    let valorDesconto = (preco * percentual) / 100;
    return preco - valorDesconto;
}

let valorFinal = calcularDesconto(200, 10);
console.log(valorFinal);