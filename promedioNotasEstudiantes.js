function promedioEstudiantes(estudiantes){
    estudiantes.forEach(function(est){
        let suma = 0;
        for(let i = 0; i < est.notas.length; i++){
            suma = suma + est.notas[i];
        }
        let promedio = suma / est.notas.length;
        console.log(est.nombre + " - " + promedio);
    });
};
let estudiantes = [
    {nombre:"Ana", notas:[4,5,3]},
    {nombre:"Luis", notas:[3,2,4]}
];
promedioEstudiantes(estudiantes);