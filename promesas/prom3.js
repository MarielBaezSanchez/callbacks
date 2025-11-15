//funcion que regrese true
function regresarTrue(){
    return true;
}



// Promesa 1
function sumarLento(numero){
    return promesa = new Promise( function(resolve, reject) {
        setTimeout(function(){
            resolve(numero + 1);
            //reject('sumar lento falló')
        }, 3500);
    });
}

let sumarRapida = ( numero ) => {
    return new Promise ( function( resolve, reject ) {
        setTimeout(() => resolve( numero + 1), 300)
    })
}

// Promesa 2
//function sumarRapida(numero){
   // return new Promise( function(resolve, reject) {
     //   setTimeout(function(){
       //     resolve(numero + 1);
            //reject('sumar rapida falló')
       // }, 200);
    //});
//}

let datos =[ sumarLento(5), sumarRapida(10), true, 'hola mundito', 55]
Promise.race( [ datos ]).then(respuesta => {
    console.log(respuesta);
}).catch(console.log)