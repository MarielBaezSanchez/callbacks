// Ejemplo de callback
function sumarUno(numero, callback){
  if(numero >= 7){
    return callback("El número no se puede generar, deberia dejar la Tecnologia")
  }

  setTimeout(function() {
    callback(null, numero + 1);
  }, 1500);
}

// Consumiendo el callback
sumarUno(5, function(error, nuevoNumero){
  if (error) {
    return console.error(error);
  }
  console.log("El nuevo número 1 es: " + nuevoNumero);
  sumarUno(nuevoNumero, function(error, nuevoNumero2){
    if (error) {
      return console.error(error);
    }
    console.log("El nuevo número 2 es: " + nuevoNumero2);
    sumarUno(nuevoNumero2, function(error, nuevoNumero3){
      if (error) {
        return console.error(error);
      }
      console.log("El nuevo número 3 es: " + nuevoNumero3);
    });
  });
});