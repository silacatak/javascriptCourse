console.log(typeof 42);

console.log(typeof 'kodluyoruz');

console.log(typeof true);

console.log(typeof Variable);


//isInteger( ) yöntemi, sayıların tam sayı olup olmadığını belirler.
Number.isInteger(123) 
Number.isInteger(-123) 
Number.isInteger(0.5) 

//isFinite () yöntemi, bir değerin sonlu bir sayı olup olmadığını belirler.
Number.isFinite(0) 
Number.isFinite('123') 
Number.isFinite('Hello') 
Number.isFinite(-Infinity) 
Number.isFinite(0 / 0) 

// Number.isNaN () yöntemi, bir değerin NaN (Not-A-Number) olup olmadığını belirler.
Number.isNaN(123) 
Number.isNaN(0) 
Number.isNaN('123') 
Number.isNaN('Hello') 
Number.isNaN('') 
Number.isNaN(true) 
Number.isNaN(undefined) 
Number.isNaN('NaN') 
Number.isNaN(NaN) 

console.log(String(123)) // string değer
ParseInt(123)

Boolean({}) // true
Boolean([]) // true
Boolean(Symbol()) // true
!!Symbol() // true
Boolean(function() {}) // true

console.log(Boolean({})) // true
console.log(Boolean([])) // true
console.log(Boolean([1,2,3])) // true
console.log(Boolean({13:234})) //true