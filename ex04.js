
let horas = prompt("Que horas são")

if(horas >= 0 && horas <=11){
    alert("Bom dia")
}else if(horas >=12 && horas <=17){
    alert("Boa tarde")
}else if(horas>=18 && horas <=23){
    alert("Boa noite")
}else{
    alert("Horário inexistente")
}