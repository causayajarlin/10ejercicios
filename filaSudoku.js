function verificarFila(fila){
    let valido = true;
    fila.forEach(function(num, i){
        for(let j = i + 1; j < fila.length; j++){
            if(num == fila[j]){
                valido = false;
            }
        }
    });
    return valido;
};
let fila = [5,3,4,6,7,8,9,1,2];
console.log(verificarFila(fila));