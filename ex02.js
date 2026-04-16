
let anoN = prompt("Digite seu ano de nascimento")
let anoA = prompt("Digite o ano atual")

let idade = anoA - anoN

if(idade >= 18){
    alert("Você já pode tirar sua carteira de habilitação")
}else{
    alert("Você ainda não pode tirar sua carteira de habilitação")
}