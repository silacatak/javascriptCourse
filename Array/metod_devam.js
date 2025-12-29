//includes() :bir elemanın dizi içerisinde bulunup bulunmadığını kontrol eder.
// Boolean (true/false) olarak çıktı alınır.

var Boolean = ['True', 'False']

console.log(Boolean.includes('Undenied'))

//slice() bir dizinin bir kısmını kopyasını alır yeni dixi oluşruamk için kullanılır.
// kopyalamak istediğimiz elemanların aralığını başlangıç ve bitiş indeksleri olacak şekilde iki 
//parametre olarak giriyoruz. Bitiş indeksindeki değerin aralığa dahil olmadığını unutmayalım

var bool = Boolean.slice(0,2)
console.log(bool[0],bool[1])

//join() dizi içindeki verileri string olarak yazmaya yarar parantez iiçinde belirttiğin parametre ile aralara yazdırabilirsin
// parametre vermezsen virgül bastırır.

var fruit = ["strawberry", "apple","cherry","plum","pineapple"]

var fruit = fruit.join(" peach ")
console.log(fruit)

//concat() farklı dizileri birleştirme yapar

console.log(fruit.concat(Boolean))

const malzemeler = ["yumurta", "un", "süt"];

malzemeler.forEach(function(malzeme, malzemeIndeksi) {
    console.log(malzeme, malzemeIndeksi);
});


/////////////////////  some() --->every() metodu da benzer

const sayilar = [4,5,6];

// sonucu görebilmek çıktıyı sonuc adlı değişkende tutalım:
const sonuc1 = sayilar.some(function(sayi) {
    return sayi > 5 ;
});

console.log(sonuc1);
// Dizi içerisinde 5'ten büyük bir eleman bulunduğu için çıktıda "true" görmeyi bekleriz.


const sonuc2 = sayilar.some(function(sayi) {
    return sayi <3;
});

console.log(sonuc2);
// Dizi içerisinde 3'ten küçük herhangi bir sayı olmadığı için çıktıda "false" görmeyi bekleriz.


