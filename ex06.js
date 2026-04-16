
let altura= prompt("Digite a sua altura");
let peso = prompt("Digite o seu peso");

let imc = peso / (altura * altura);
imc = imc.toFixed(2);

if(imc<=18.5){
    alert("Abaixo do peso");
}else if(imc>18.5 && peso < 25){
    alert("Peso normal");
}else if(imc >=25 && imc<30){
    alert("Sobrepeso")
}else{
    alert("Obesidade")
}