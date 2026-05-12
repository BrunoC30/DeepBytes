//importações

import { EfeitoHacker, medidorPerigo } from "./animation.js";


const titulo = document.querySelector("#tituloheader");
const navButtons = document.querySelectorAll("#navBar button");
const explorar = document.querySelector("#explorar");

 const cards = document.querySelectorAll(".card");

 checarRetorno();

//ADICIONA PAGINAÇÃO PARA OS BOTÕES DA NAVBAR
for(let button of navButtons){

    button.addEventListener("click",()=>{
        console.log("button clicked up!");
        paginar();
    })
    
}

explorar.addEventListener("click",()=>{
    paginar()
})


cards.forEach(card=>{
    //envio de dados
    card.addEventListener("click",()=>{
        let nomeMalware = card.querySelector(".nomeMalware").textContent;
        let img = card.querySelector(".imgMalware").src;
        let perigo = card.dataset.perigo;
        let subclasse = card.dataset.subclasse;
        let descricao = card.dataset.desc;
        let eventos = card.dataset.eventos;
    //console.log(nomeMalware,img,perigo,subclasse,descricao,eventos);

    localStorage.setItem("card", JSON.stringify({
        nome:nomeMalware,
        img:img,
        perigo:perigo,
        subclasse:subclasse,
        desc:descricao,
        eventos:eventos
    }));

window.location.href="card.html";
    });

  
  let nivelCor = medidorPerigo(card.dataset.perigo);
  let corPerigo = card.querySelector(".corPerigo");
  corPerigo.textContent = card.dataset.perigo;
  corPerigo.style.color = nivelCor.cor;

  let medidor = card.querySelector(".nivelP");
  medidor.style.color = nivelCor.cor;
  medidor.textContent = nivelCor.perigo;



});


function paginar(){
    const listaDePaginas = document.querySelectorAll("section");

    for(let pagina of listaDePaginas){
        pagina.classList.toggle("hide");

        if(pagina.className!="hide"){
            titulo.textContent = pagina.id;
        }
    }

}

function checarRetorno(){
    let condicao = JSON.parse(localStorage.getItem("trafego")) || {};
    
        if(condicao.intro===undefined || condicao.intro===null){
            localStorage.setItem("trafego", JSON.stringify({intro:true}));
        }else if(condicao.intro===false){
            paginar();
        }
            localStorage.setItem("trafego", JSON.stringify({intro:true}));
}

const elementos = document.querySelectorAll("h1, h2, h3 , a, li, .leitura p");
elementos.forEach(el => EfeitoHacker(el));
