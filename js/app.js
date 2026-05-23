// Array methods part 2
// splice (startNUm, deletedCount, put)
let arr = [1, 2, 3, 4, 5, 6, 7,];
console.log(arr.splice(2, 3, 4, 'ji'));
console.log(arr);

let hi = ['Hello', 'my', 'Pumpkins', 'group'];
console.log(hi.splice(1, 1, 'our'));
console.log(hi);

let fruits = ['apple', 'banana', 'chery', 'strawbery']
console.log(fruits.slice(3, 1, 'melon'));
console.log(fruits);

// indexof() - valueni joylashgan indexini qaytaradi
let nums = ['salom', 'lorem', 'qwerty'];
console.log(nums.indexOf('lorem'));

// includes () - biz bergan valu arrayda borligini tekshiradi // booleon qaytaradi
console.log(nums.includes('salo')); // false
console.log(nums.includes('lorem')); // true

// every () - valuelar har biri shartga mos bolsa true aks holda false qaytadi => && bilan bir xil 
let countries = ['Poland', 'Swiden', 'Usa', 'Canada'];
console.log(countries.every(countries.length > 5));

let students = [
  'Mirmaxmud',
  'Mushtariy',
  'Ziyoda',
  'Sardorbek',
  'Osimxon',
  'Maqsadbek',
  'Murodjon',
];

let result = students.every(student => student.includes('a'))
console.log(result); //false

// some () - valuelardan birortasi sharga mos bolsa doim qaytadi => || bilan qaytadi
let pumkins = students.some(pumkin => pumkin.includes('i'))
console.log(pumkins);

// sort -
let raqamlar = [1, 4, 78, 9, 0, 8, 7, 12, 678, 90];
console.log(raqamlar.sort());
console.log(raqamlar.sort((a, b) => a - b));
console.log(raqamlar.sort((a, b) => b - a));


let alphabet = ['a', 'c', 'g', 'h', 'd', 'z', 'x', 'b'];
console.log(alphabet.sort());
console.log(students.sort());







