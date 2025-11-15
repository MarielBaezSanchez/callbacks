fetch('https://jsonplaceholder.typicode.com/users')
      .then(respuesta => {
        respuesta.json().then(console.log)
      }). catch(console.error())