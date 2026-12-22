// Навчитися розумыти який тип даних у нас -----------

// -------- Type Data (Типи даних) -------

// ------- Примитіви ---------
// 1. Number(число)
// 2. Bigint(великі числа)
// 3. String(строка)
// 4. Boolean(булево значення, логічний тип)
// 5. Null(нул)
// 6. undefined(невизначений)
// 7. Symbol(унікальний id проперті об'єктів)

// --------- Складні типи ---------
// 8. Object(Об'єкт)
// object
// array
// function
// class
// ==============================================
// 1. Number(число) -------
// let numb = 8;
// let numb_2 = 4.3;
// let numb_3 = 5e8; //500000000
// let numb_4 = Infinity;
// let numb_5 = 10 - '2 year';  // NaN - Not a number
let numb_6 = -Infinity;
let rezult = 8 - 'abc';

// console.log(typeof rezult);
// 1) Повертає значення змінної
// 2) Визначає тип значення змінної
// 3) Виводить в консоль тип даних змінної



// 2. BigInt (великі числа) 2 в 53 - 1 ----------

let bigNumb = 10000000000000000000000000000n;

// console.log(typeof bigNumb);

// ------------------------
// console.log(typeof '3' - 1);
// console.log(typeof(typeof '3' - 1));

// 3. String (Строка) ----------------
// '', "", ``

let str = 'I';
let str_2 = `Like`
let str_3 = "NaviScholl everyday!";
let str_4 = "123";
let currentYear = new Date().getFullYear();

let allStrings = `${str} ${str_2} - ${str_3} from ${currentYear} years`;
// console.log(allStrings);
// console.log(typeof allStrings);
// console.log(typeof str_4);

let someString = `${str} ${str_2} This Game`;
let someString_2 = str + " " + str_2 + " This Game";
let someString_3 = `${str} ${str_2} ${str_3} ${str_4}`;

// 'I Like NaviScholl everyday! 123'
// console.log(someString_3);
// str + " " + str_2 + " " + str_3 + " " + str_4
// str + " " + str_2 + " " + str_3 + " " + str_4


// C - `${str} ${str_2} ${str_3} ${str_4}`
// D - `${str} ${str_2} ${str_3} ${str_4}`

// 4. Boolean (Булев тип)---------------------------------------------------

// 1) true (істина, так)
// 2) false (ложь, ні)

let isLogged = true;
let boolean_2 = false;

// 400, 350, 150

// 400 > 350  = true
// 350 < 150 = false
// 5 == 6 = false



// === - строге порівняння

// 5. null (Навмисно відсутнє значення)-----------------------------

let emptyValue = null;
let selectedProduct = null;

console.log(typeof emptyValue);

// 6. undefined (Значення ще не задане) ----------------

let endCourseTime;

console.log(endCourseTime);

// -------------- Практика ----------

let phone;
const selectedCity = null;
const isRegistered = false;

console.log(phone);
console.log(selectedCity);
console.log(isRegistered);
console.log(typeof isRegistered);
console.log(typeof selectedCity);
console.log(20 > 30);
console.log(null === undefined); // false

let userPhone;

console.log(userPhone);
console.log(typeof userPhone);

userPhone = '+380991234567';

console.log(userPhone);
console.log(typeof userPhone);


let userName = prompt(`Як твоє ім'я?`);

console.log(userName);
console.log(typeof userName);

if (userName === 'Ivan') {
    console.log(`Hello Mentor!`);
} else {
    console.log(`You are not Mentor? Go Home!`);
}

console.log('true' == true);