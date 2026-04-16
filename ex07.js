
let l1 = prompt("Digite um lado do triângulo")
let l2 = prompt("Digite o outro lado")
let l3 = prompt("Digite o ultimo lado")

if(l1+l2 >l3){
    if(l1==l2 && l2==l3){
        alert("Triângulo equilátero")
    }else if(l1 == l2 || l2==l3 || l1==l3){
        alert("Triângulo isóceles")
    }else{
        alert("Triângulo escaleno")
    }

}else{
    alert("Não existe esse triângulo")
}
