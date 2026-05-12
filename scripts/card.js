import { EfeitoHacker , medidorPerigo } from "./animation.js";

//recuperação dos dados
const dadosCard = JSON.parse(localStorage.getItem("card"));
console.log(dadosCard);

const exit = document.querySelector("#exit");

exit.addEventListener("click",()=>{
    localStorage.setItem("trafego", JSON.stringify({intro:false}));
    window.location.href="index.html";
})


const img = document.querySelector("#bigImg");
const nome = document.querySelector(".cardName");
const subclasse = document.querySelector(".cardsubclasse");
const perigoDado = document.querySelector(".perigoDado");
const medidor = document.querySelector(".medidor");
const desc = document.querySelector(".desc");
const incidentes = document.querySelector(".incidentes");

img.src = dadosCard.img;
nome.textContent = dadosCard.nome;
subclasse.textContent = dadosCard.subclasse;

perigoDado.textContent =dadosCard.perigo
let nivelCor = medidorPerigo(perigoDado.textContent);
perigoDado.style.color=nivelCor.cor;
medidor.textContent  = nivelCor.perigo;
medidor.style.color = nivelCor.cor;

desc.textContent = dadosCard.desc;
incidentes.textContent =  dadosCard.eventos;

const elementos = document.querySelectorAll(".leitura p");
elementos.forEach(el => EfeitoHacker(el));
