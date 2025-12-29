/*Diziye Yeni Eleman Eklemek
Dizilere push(), unshift() ve splice() metotlarıyla yeni eleman ekleyebiliriz. 

splice() metot
splice() metot diziye hem eleman eklemek için hem de eleman silmek için kullanılır.
Metodun ilk parametresi işlemin yapılacağı index numarasını, ikinci parametre ise 
kaç elemanın silineceğini belirtir.


*/

var sports = ['Tennis','Footbal','Basketball'];

document.body.innerHTML= sports;

//push() sonuna ekleme yapar
//unshift() başına ekleme yapar

sports.splice(1,0,'Baseball');
console.log(sports);
