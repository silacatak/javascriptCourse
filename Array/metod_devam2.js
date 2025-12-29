/*filter()
belirli bir koşulu sağlayan elemanlar ile yeni bir dizi oluşturmamıza 
dolayısıyla dizi elemanlarını filtrelememize yarıyor.,

Yeni oluşacak diziyi bir değişkende saklıyoruz.
Orijinal dizi bozulmuyor.
*/

const numbers = [1,2,3,4,5,6,7,8,9]

filterNumber= numbers.filter(function(num){
    return num%2 ==0 ? num: undefined;

})
console.log(filterNumber)



/*find()
Bu metot belirtilen koşula uyum sağlayan dizi elemanını bulmamızı sağlar.

Diğer metotların aksine find metodu elemanın kendisini döner.

Koşulu sağlayan birden fazla eleman varsa, bulduğu ilk elemanı döner.

Koşulu sağlayan bir eleman bulamazsa undefined döner.

*/

const sayilar = [4,5,6,7];

const bulunacakEleman1 = sayilar.find(function(sayi) {
    return sayi === 5;
});
console.log(bulunacakEleman1);
// Dizi içerisinde 5 eleman olarak bulunduğu için çıktıda elemanın kendisini yani 5 görmeyi bekleriz.


const bulunacakEleman2 = sayilar.find(function(sayi) {
    return sayi > 5;
});
console.log(bulunacakEleman2);
// Dizi içerisinde 5'ten büyük birden fazla eleman olduğu için koşula uyan ilk elemanı yani 6'yı görmeyi bekleriz.


const bulunacakEleman3 = sayilar.find(function(sayi) {
    return sayi < 3;
});
console.log(bulunacakEleman3);
// Dizi içerisinde 3'ten küçük bir eleman olmadığı için çıktıda undefined görmeyi bekleriz.
