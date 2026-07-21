const API="http://localhost:3003";

let usuario="";
let juegoActual="";


function guardarJugador(){

usuario=document.getElementById("usuario").value;

mensaje.innerHTML=
"Bienvenido "+usuario;

}


function jugar(juego){

juegoActual=juego;

titulo.innerHTML=juego;

resultado.innerHTML=
"Presiona completar para ganar puntos";

}


async function ganar(){

if(usuario==""){
alert("Ingrese jugador");
return;
}


await fetch(API+"/resultados",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({

usuario:usuario,

juego:juegoActual,

puntaje:100

})

});


resultado.innerHTML=
"🎉 Puntaje registrado";


}


async function verRanking(){

let r=await fetch(API+"/ranking");

let data=await r.json();


ranking.innerHTML=data.map(x=>

"<p>🏆 "+x.usuario+
" - "+x.puntaje+" puntos</p>"

).join("");

}