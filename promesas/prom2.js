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


// Promesa 2
function sumarRapida(numero){
    return new Promise( function(resolve, reject) {
        setTimeout(function(){
            //resolve(numero + 1);
            reject('sumar rapida falló')
        }, 200);
    });
}

// Consumiendo las promesas
//sumarLento(5).then(console.log); // Imprime en 2.5 segundos el numero 6
//sumarRapida(10).then(console.log); // Imprime en 300 milisegundos el numero 11

//usando las promesas en cadena
let datos = [ sumarLento(5), sumarRapida(10), true, 'hola, mundo', regresarTrue()];
Promise.all(datos).then(respuestas => {
    console.log(respuestas);
}).catch(console.log)