const express=require("express");
const cors=require("cors");

const app=express();
const PORT=3003;

app.use(cors());
app.use(express.json());

let resultados=[];

app.post("/resultados",(req,res)=>{

const {usuario,juego,puntaje}=req.body;

const nuevo={
 id:resultados.length+1,
 usuario,
 juego,
 puntaje:Number(puntaje),
 fecha:new Date().toISOString().slice(0,10)
};

resultados.push(nuevo);

res.json({
 mensaje:"Puntaje registrado",
 resultado:nuevo
});

});


app.get("/ranking",(req,res)=>{

let ranking={};

resultados.forEach(r=>{

if(!ranking[r.usuario])
ranking[r.usuario]=0;

ranking[r.usuario]+=r.puntaje;

});


const lista=Object.keys(ranking)
.map(usuario=>({
usuario,
puntaje:ranking[usuario]
}))
.sort((a,b)=>b.puntaje-a.puntaje);


res.json(lista);

});


app.get("/resultados",(req,res)=>{
res.json(resultados);
});


app.listen(PORT,()=>{
console.log("🏆 Servicio Resultados funcionando puerto 3003");
});