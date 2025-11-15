//petición GET
//https://jsonplaceholder.typicode.com/todos/1
//https://jsonplaceholder.typicode.com/users


fetch('https://jsonplaceholder.typicode.com/users')
      .then(respuesta => {
        respuesta.json().then(console.log)
      }). catch(console.error())