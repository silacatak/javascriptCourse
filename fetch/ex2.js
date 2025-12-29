//API dokümanında Resources bölümünde belirtilen kaynaklardan /users uzantısındaki verileri alıp console’a yazdıracak kodu yazın.

fetch("https://jsonplaceholder.typicode.com/users").then(
    response => response.json()
).then(
    json => console.log(json)
).catch((err) =>
    console.log(err)
)

//Json Placeholder API servisinin /comments uzantısında mevcut verilerden, her bir comment içerisindeki email’leri console’a yazdıracak kodu yazın.

let emailList = document.querySelector("#emailList")

fetch("https://jsonplaceholder.typicode.com/comments").then(
    response => response.json()
).then( json => json.forEach(item => {
   let liDOM = document.createElement("li")
   liDOM.innerHTML = item.email
   emailList.append(liDOM)
}))
