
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


export function medidorPerigo(outPut){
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


}
