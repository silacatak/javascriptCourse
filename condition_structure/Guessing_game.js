/*Bilgisayar tarafından 10 'a kadar tutulmuş olan rastgele sayıyı bulalım */


var randomNumber = Math.floor(Math.random() * 10);
var guess = prompt(" Bir sayı gir ve rastgale sayıyı bulmaya çalış");

if ( randomNumber === guess && guess != null){
    alert("Bildiniz!! Random sayımız:" +randomNumber);
}else if(guess == " "){
    alert("Boş giriş yaptınız!!");

}else if (guess == null){
    alert("Giriş yapmaktan vazgeçtiniz");
}else{
    alert("Bir daha deneyiniz.Random sayı:"+ randomNumber);
}