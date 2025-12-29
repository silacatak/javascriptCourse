// Bir Array metodu olan filter(), dizi elemanlarını döngüye alıp, istediğimiz koşula sahip olanlarla yeni bir dizi oluşturmak için kullanılır.

let products = ["telefon" , "bilgisayar", "teleskop" , "tablet" ," fare"]

let newProducts = products.filter(product=>product.length > 8);
console.log(newProducts); // bilgisayar 

console.log("**********************************************")


const person = [{
    name: "Adem",
    age: 25,
    languages: ["JavaScript", "CSS"],
    },
    {
    name: "Oğuz",
    age: 33,
    languages: ["Java", "HTML"],
      }
    ];

/*
Soru 1: Yukarıdaki diziyi kullanarak filter() metodu ile yaşı 30'dan büyük olan kişiyi getirin.

Soru 2: Yukarıdaki diziyi kullanarak filter() metodu ile JavaScript bilen kişiyi getirin.
 */

const oldAge = person.filter(personAge => personAge.age > 30);
console.log(oldAge[0].name);

const knowJavascpt = person.filter(knowjs => knowjs.languages ==="Javascript")
console.log(knowJavascpt.name);
