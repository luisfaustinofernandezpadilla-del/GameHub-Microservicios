
const express=require("express");
const cors=require("cors");
const app=express();

app.use(cors());
app.use(express.json());

let juegos=[
{id:"memoria",nombre:"Memoria Visual",descripcion:"Encuentra parejas"},
{id:"adivina",nombre:"Adivina Número",descripcion:"Encuentra el número"},
{id:"puzzle",nombre:"Rompecabezas",descripcion:"Ordena piezas"},
{id:"quiz",nombre:"Quiz Visual",descripcion:"Responde preguntas"}
];

let resultados=[];

app.get("/juegos",(req,res)=>res.json(juegos));

app.post("/resultados",(req,res)=>{
resultados.push(req.body);
res.json({mensaje:"resultado guardado"});
});

app.get("/ranking",(req,res)=>res.json(resultados));

app.listen(8080,()=>console.log("Gateway activo 8080"));
