
let n1 = +prompt("Digite um número")
let n2 = +prompt("Digite outra operação")

let operação = prompt("Qual operação deseja")

let resultado = 0;

if(operação === "+"){
    
    resultado = n1+n2
    alert("O resultado da adição é "+resultado)

}else if(operação === "-"){
    
    resultado = n1-n2
    alert("O resultado da subtração é "+resultado)

}else if(operação === "*"){
    
    resultado = n1*n2
    alert("O resultado da multiplicação é "+resultado)

}else if(operação === "/"){

    resultado = n1/n2
    alert("O resultado da divisão é "+resultado)

}else{
    alert("Essa operação não existe")
}