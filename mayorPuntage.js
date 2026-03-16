function mejorJugador(jugadores){
    let mejor = "";
    let mayor = 0;
    jugadores.forEach(function(j){
        let suma = 0;
        j.puntos.forEach(function(p){
            suma = suma + p;
        });
        if(suma > mayor){
            mayor = suma;
            mejor = j.nombre;
        }
    });
    console.log("Mejor jugador:", mejor);
};
let jugadores = [
    {nombre:"Carlos", puntos:[10,20,30]},
    {nombre:"Maria", puntos:[15,25,10]}
];
mejorJugador(jugadores);