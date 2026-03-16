function sumarMartiz(matriz){
    let suma = 0;
    for(let i=0;i<matriz.length;i++){
        for(let j=0;j<matriz[i].length;j++){
            suma=suma+matriz[i][j];
        };
    };
    return suma;
};
console.log(sumarMartiz([[1,2,3],[4,5,6],[7,8,9]]));