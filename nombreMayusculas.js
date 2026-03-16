function nombresMayusculas(personas) {
    let nuevos = personas.map(function(p) {
        return { nombre: p.nombre.toUpperCase() };
    });
    nuevos.forEach(function(p) {
        console.log("nombre:", p.nombre);
    });
};
let personas = [
    {nombre:"ana"},
    {nombre:"luis"},
    {nombre:"carlos"}
];
nombresMayusculas(personas);