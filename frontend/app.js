
const API="http://localhost:8080";
let jugador="";

function entrar(){
jugador=document.getElementById("usuario").value;
bienvenida.innerHTML="Bienvenido "+jugador;
}

async function cargar(){
let r=await fetch(API+"/juegos");
let j=await r.json();
juegos.innerHTML=j.map(x=>`
<div class="card">
<h3>${x.nombre}</h3>
<p>${x.descripcion}</p>
<button onclick="jugar('${x.id}')">Jugar</button>
</div>`).join("");
}

function jugar(id){
titulo.innerHTML=id;
zona.innerHTML=`<button onclick="puntuar('${id}')">Completar juego</button>`;
}

async function puntuar(juego){
await fetch(API+"/resultados",{
method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify({usuario:jugador,juego,puntaje:100})
});
alert("Puntaje guardado");
}

async function ranking(){
let r=await fetch(API+"/ranking");
tabla.innerHTML=JSON.stringify(await r.json(),null,2);
}

cargar();
