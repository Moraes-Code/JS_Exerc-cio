
function somar(){

let soma = 0;
let n;

while(true){
n = prompt("Digite um número (Cancelar para parar)");

if(n == null){
break;
}

soma = soma + Number(n);
}

alert("Soma total: " + soma);

}
