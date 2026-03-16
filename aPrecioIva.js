function aumentarPreciosIVA(precios){
    let nuevosPrecios = precios.map(function(precio){
        return precio + (precio * 0.19);
    });
    return nuevosPrecios;
}
console.log(aumentarPreciosIVA([100,200,300]));