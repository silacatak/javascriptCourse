//Bir for döngüsü, belirtilen koşul doğru olduğu sürece komutların çalıştırılmasını sağlar. Koşul sağlanmazsa döngü çalışmayı durdurur.


//  iç döngü de 3 değerinde break ifadesi çalışır ve o anda iç döngüden çıkılır yani
//iç döngü sonlanır.Fakat dış döngünün işleyişi aynen devam eder

for (var i = 0; i <= 10; i++) {
    console.log("dış döngü: " + i);
    for (var j = 0; j <= 5; j++) {
      if (j == 3) {
        break;
      }
      console.log("iç döngü" + j);
    }
   }

console.log("*********************************");


cikis_etiketi: for (var i = 0; i <= 5; i++) {
    for (var j = 0; j <= 50; j++) {
      if (j == 9) {
        break cikis_etiketi;
      }
      console.log("iç döngüden j :" + j);
    }
} // 8 den sonra döngüyü kırdı break ile cikis_etiketi nin işlemleri sonlandı

console.log("********************");


gec_etiketi: for (var i = 0; i <=5; i++) {
    for (var j = 0; j <= 4; j++) {
      if (j == 2) {
        continue gec_etiketi;
      }
      console.log("iç döngüden j :" + j);
      console.log("dış döngü i:" +i);
    }
   
}



