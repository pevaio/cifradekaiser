// O código funciona da seguinte forma: pede uma letra, transforma em unicode,
// a função "for" permite que cada letra, uma por uma, seja transformada
// em um loop e adicionado o valor 1, depois transformada de novo em
// caracteres convencionais. Ou seja, "abc" será "bcd".

// Código para criptografar

function criptografar() {
    const texto = prompt("Favor digitar. Não aceitamos números ou símbolos.");

    if (!/^[a-zA-Z]+$/.test(texto)) {
        console.log("Entrada inválida, a mensagem deve ser toda alfabética devido às complicações do Python.");
    } else {
        let resultado = "";
        for (let letra of texto) {
            if (/^[a-zA-Z]$/.test(letra)) {
                resultado += String.fromCharCode(letra.charCodeAt(0) + 1);
            }
        }

        document.getElementById("resultado").innerText = resultado + " >_<";
    }
}

function descriptografar() {
    const texto = prompt("Favor digitar. Não aceitamos números ou símbolos. ");

    let resultado = "";

    // Código para descriptografar

    for (let letra of texto) {
        if (/[a-zA-Z]/.test(letra)) {
            const codigo = letra.charCodeAt(0);
            if (letra === letra.toLowerCase()) {
                if (letra === "a") {
                    resultado += "z";
                } else {
                    resultado += String.fromCharCode(codigo - 1);
                }
            } else if (letra === letra.toUpperCase()) {
                if (letra === "A") {
                    resultado += "Z";
                } else {
                    resultado += String.fromCharCode(codigo - 1);
                }
            }
        } else {
            resultado += letra;
        }
    }

    document.getElementById("resultado2").innerText = resultado + " :3";
}
