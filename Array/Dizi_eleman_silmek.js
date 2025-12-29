/*
Diziden Eleman Silmek
Dizilerden pop(), shift() ve splice() metotlarıyla eleman silebiliriz.
*/


var cooking= ["Pasta","soup","dessert"];

//pop() var olan dizinin son elemanı silinir.Parantez içerisine parametre almaz.
cooking.pop()
console.log(cooking)

//shift() başından eleman siler

//splice() Metodun ilk parametresi işlemin yapılacağı index numarasını, ikinci 
//parametre ise kaç elemanın silineceğini belirtir.

cooking.splice(1,1)
console.log(cooking)

