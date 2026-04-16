let seletor
let valorProduto
let valorFinal

function calcularValor(){
    valorProduto = +prompt("Qual o valor do produto")
    seletor = +prompt("Qual será a forma de pagamento")

    if(seletor == 1){

        valorFinal = valorProduto - (valorProduto * 0.1)
        alert("O valor final do produto é: "+valorFinal)

    }else if(seletor == 2){

        valorFinal = valorProduto - (valorProduto * 0.05)
        alert("O valor final do produto é: "+valorFinal)

    }else if(seletor == 3){

        valorFinal = valorProduto
        alert("O valor final do produto é: "+valorFinal)

    }else if(seletor == 4){

        valorFinal = valorProduto + (valorProduto * 0.1)
        alert("O valor final do produto é: "+valorFinal)

    }else{

        alert("Operação Inexistente")

    }

}