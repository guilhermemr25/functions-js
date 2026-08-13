function classificarNota(nota) {
    if (nota == 9 || nota == 10) {
        return "Excelente";
    } else if (nota == 8 || nota == 7) {
        return "Bom";
    } else if (nota == 6) {
        return "Aprovado";
    } else {
        return "Reprovado";
    }
}

console.log(classificarNota(7));