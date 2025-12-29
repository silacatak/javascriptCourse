/*
// arrow function,Fat Arrow Fonksiyon 
let carp = (sayi1,sayi2) => sayi1*sayi2;

alert(carp(2,45));

const helloWorld = () => console.log("Hello");

let experience = prompt("Kaç yıllık deneyiminiz var",4);

//Function expression,
const developer = experience > 3 ?
 () => alert("Bu konuyu çok iyi biliyorum"):
 () => alert("BU konu da fikrim yok ");

developer();
*/

//Function declaration
function greetings(firstName,lastName){
    let info = `Merhaba ${firstName} ${lastName}`
    return info
}

let greetingsInfo = greetings("sıla","çatak");

function domIdWriteInfo(id,info){
    let domObject = document.querySelector(`#${id}`)
    domObject.innerHTML = info
}

domIdWriteInfo(`info`,greetingsInfo)
domIdWriteInfo(`hello`,greetings("SILA", "ÇATAK"))