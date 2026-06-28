  function iniciar(){
    document.getElementById('inicio').style.display = 'none';

    let audio = document.getElementById('musica');
    audio.volume = 0.4;
    audio.play();

    iniciarSistema();
    
  }


/* BARRA */
function iniciarSistema(){


let barra=document.getElementById("barra");
let largura=0;

let load=setInterval(()=>{
largura+=2;
barra.style.width=largura+"px";

if(largura>=190){
clearInterval(load);
segundaTela();
}
},30);
}
/* TEXTO PONTOS */
let texto=document.getElementById("texto");
let pontos="";

setInterval(()=>{
if(pontos.length<3){
pontos+=".";
}else{
pontos="";
}

texto.innerHTML="Procurando a pessoa mais incrível do planeta"+pontos;

},500);

/* TELA 2 */
function segundaTela(){
document.getElementById("titulosBarra").style.display="none";
document.getElementById("tela2").style.display="block";

setTimeout(terceiraTela,4000);
}

/* TELA 3 */
function terceiraTela(){

document.getElementById("tela2").style.display="none";
document.getElementById("tela3").style.display="block";

let t=document.getElementById("tela3");

setTimeout(()=>t.innerHTML+="<h3>✔ Conectando...</h3>",1000);
setTimeout(()=>t.innerHTML+="<h3>✔ Carregando banco de dados...</h3>",2500);
setTimeout(()=>t.innerHTML+="<h3>✔ Analisando bilhões de pessoas...</h3>",4000);
setTimeout(()=>t.innerHTML+="<h3>✔ Pessoa encontrada!</h3>",5500);

setTimeout(quartaTela,7000);
}

/* TELA 4 */
function quartaTela(){

document.getElementById("tela3").style.display="none";
document.getElementById("tela4").style.display="block";

document.getElementById("foto").src="WhatsApp Image 2026-06-27 at 17.07.24.jpeg";

setTimeout(quintaTela,3000);
}

/* TELA 5 */
function quintaTela(){

document.getElementById("tela4").style.display="none";
document.getElementById("tela5").style.display="block";

let partes = [
"Eu não sei em que momento isso aconteceu...",
"mas de algum jeito, meu coração te reconheceu.",
"Não como acaso… mas como destino.",
"Entre bilhões de pessoas, era você.",
"Como se alguém lá em cima tivesse cuidado de tudo isso.",
"Alinhando caminhos, encurtando distâncias...",
"e apagando todos os desencontros.",
"Talvez os anjos realmente cantem quando duas almas se encontram.",
"Perto de você tudo fica leve.❤️"
];

let i = 0;
let el = document.getElementById("tela5");

function mostrar(){

if(i < partes.length){
el.innerHTML += "<h3>" + partes[i] + "</h3>";
i++;
setTimeout(mostrar, 2500);
}else{
finalTela();
}

}

mostrar();
}

/* FINAL */
function finalTela(){

document.getElementById("tela5").style.display="none";
document.getElementById("final").style.display="block";

/* texto carta */
let textoFinal="Mesmo analisando bilhões de pessoas... o sistema sempre escolhe você ❤️";

let el=document.getElementById("carta");
let i=0;

function escrever(){

if(i<textoFinal.length){
el.innerHTML+=textoFinal.charAt(i);
i++;
setTimeout(escrever,40);
}else{
efeitos();
}

}

escrever();
}

/* EFEITOS FINAIS */
function efeitos(){

let audio = document.getElementById("musica");
audio.volume = 0.4;
audio.play()
/* tenta tocar direto também */


/* ❤️ corações */
let efeito=setInterval(()=>{

let h=document.createElement("div");
h.classList.add("heart");
h.innerHTML="❤️";

h.style.left=Math.random()*window.innerWidth+"px";

document.body.appendChild(h);

setTimeout(()=>h.remove(),4000);

},200);
}