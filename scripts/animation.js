
export function EfeitoHacker(outPut){


let texto = outPut.textContent;
outPut.textContent = "";

let i = 0;
 function escrever(texto,i){

    if(i<texto.length){
        setTimeout(()=>{
            outPut.textContent+= texto[i];
            escrever(texto, i+1);
        },15)
    }
}

escrever(texto,i);
}


export function medidorPerigo(estrelas){
//recebe uma string de estrelas
//tira os espaços
//testa na condição switch
/*
    5 = #FF0004
    4 = #FF8912
    3 = #FFFF12
    2 = #A0F32C
    1 = #5B7E19

*/
let variavelStr = estrelas;
variavelStr = variavelStr.replace(/\s+/g, "").length;


let cor = "";
let perigo = "";


switch(variavelStr){
    case 5:
        cor = "#FF0004";
        perigo = "Extremo"
        break;

    case 4:
        cor = "#FF8912";
        perigo = "Preocupante"
        break;

    case 3:
        cor = "#FFFF12";
        perigo = "Médio"
        break;

    case 2:
        cor = "#A0F32C";
        perigo = "Baixo"
        break;

    case 1:
        cor = "#5B7E19";
        perigo = "suspeito"
        break;
}

return {cor:cor,perigo:perigo}

}

