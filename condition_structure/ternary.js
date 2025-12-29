let  money = 10;
let info = document.querySelector("#info");

let canBuy = 
    (money < 17) ? "Satın alamazsın.." :
    (money > 30) ? "Satın Alabilirsin..":
    "para miktarını girmen gerekmektedir.";

info.innerHTML = canBuy;

var money1;  // undenifed 
var canBuy1 = 
    (money1 < 17) ? "Satın alamazsın..":
    (money1 > 30) ? "Satın alabilirsin..":
    "Para miktarını girmen gerekmektedir..";

console.log(canBuy1) 