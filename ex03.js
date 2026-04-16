
let n1 = +prompt("Digite a primeira nota");
let n2 = +prompt("Digite a primeira nota");


let media = (n1+n2)/2
media = media.toFixed(2)

if(media>=7){
    alert("Aprovado")
}else if(media<7 && media >=6){
    alert("Recuperação")
}else{
    alert("Reprovado")
}