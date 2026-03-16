function buscarNum(matriz, num){
    for(let i=0;i<matriz.length;i++){
        for(let j=0;j<matriz[i].length;j++){
            if(matriz[i][j] === num){
                console.log("fila",i);
                console.log("columna:",j);
            }
        }
    }
}
buscarNum([[1,2,3],[4,5,6],[7,8,9]],5);