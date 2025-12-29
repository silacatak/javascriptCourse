// https://jsonplaceholder.typicode.com üzerinde get isteği alma



/*
fetch("https://jsonplaceholder.typicode.com/todos").then(
    response => response.json()  //parse json data
).then(function(todos) {
  todos.forEach(todo => {
    console.log(todo.title)
  });
})*/


fetch("https://jsonplaceholder.typicode.com/todos").then(
    response => response.json()
).then(responseJson => {
    responseJson.forEach(item => {
        console.log(item.title)
    });
})