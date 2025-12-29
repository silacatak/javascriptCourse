/*Öğrencinin vize notunun %30'unu final notunun %70'ini alalım.
Vize ve final notunun toplamından doğan not ortalaması eğer 0-30 aralığındaysa KALDINIZ (FF) yazdıralım.
31-49 aralığındaysa DC - KOŞULLU yazdıralım.
50- 84 aralığındaysa CC - GEÇTİNİZ! yazdıralım.
85-100 aralığındaysa Notunuz AA yazdıralım.*/


var exam1 = prompt("Vize notunuzu giriniz:");
var exam2 = prompt("Final ortalamasını giriniz:");

var examAverage = (exam1*0.3)+(exam2*0.7);

if(examAverage>=0 && examAverage<=30){
    console.log("Not ortalamanız:"+examAverage+ " Kaldınız(FF)");
}else if(examAverage>=31 && examAverage<= 49){
    console.log("Not ortalamanız:" +examAverage+ " DC - Koşullu");
}else if(examAverage >= 50 && examAverage <= 84){
    console.log("Not ortalamanız:" +examAverage+ " CC - Geçtiniz");
}else if(examAverage >= 85 && examAverage <= 100){
    console.log("Not ortalamanız:" +examAverage+ " AA - Geçtiniz");
}