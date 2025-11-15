function sumarUno(numero){
    var promesa = new Promise(function(resolve, reject) {
        console.log("numero recibido: " + numero);

        if( numero >= 7){
            return reject("No puedo seguir sumando ")
        }

        setTimeout(function(){
            // solo se pone resolve, condicion si se cumple
            resolve( numero +1 );
        }, 1500);
    });
    return promesa;
}

// consumiendo la promesa

// sumarUno(5).then(function ( nuevoNumero){
//     console.log("El nuevo numero es: "+ nuevoNumero);
//     return sumarUno( nuevoNumero );
// }).then(function(nuevoNumero2) {
//     console.log("el nuevo numero 2 es "+ nuevoNumero2);
//     return sumarUno( nuevoNumero2)
// }).then(function(nuevoNumero3) {
//     console.log("el nuevo numero 3 es "+ nuevoNumero3);
//     return sumarUno( nuevoNumero3)
// })


// sumarUno(7).then( function( nuevoNumero ){
//     console.log("El nuevo numero es :"+ nuevoNumero)

// }).catch(function (error) {
//     console.log("Error en la promesa: "+ error);
// });


sumarUno(1).
then(sumarUno).
then(sumarUno).
then(sumarUno).

then(function(nuevoNumero){
    console.log("El nuevo numero es :"+ nuevoNumero)
})
.catch(error => {
    console.log("Error en la promesa: "+ error);
});