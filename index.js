// 1-masala
// let a = 25;
// let b = 7;

// while (a >= b) {
//     a = a - b;
// }
// console.log("Qoldiq = " + a);

// 2-masala
// let a = 25;
// let b = 7;
// let c = 0;
// while (a >= b) {
//     a = a - b;
//     c = c + 1;
// }
// console.log("Nechta b sigadi = " + c);

// 3-masala
// let a = 29;
// let b = 5;
// let c = 0;
// while (a >= b) {
//     a = a - b;
//     c = c + 1;
// }
// console.log("Bo‘linma = " + c + ", Qoldiq = " + a);

// 4-masala
// let a = 81;
// let b = 1;

// while (b < a) {
//     b = b * 3;
// }
// if (b == a) {
//     console.log("3 ning darajasi");
// } else {
//     console.log("3 ning darajasi emas");
// }

// 5-masala
// let a = 32;
// let b = 0;
// while (a > 1) {
//     a = a / 2;
//     b = b + 1;
// }
// console.log("b = " + b);

// 6-masala
// let a = 7;
// let b = 1;

// while (a > 0) {
//     b = b * a;
//     a = a - 2;
// }
// console.log("natija = " + b);

// 7-masala
// let a = 20;
// let b = 1;
// while (b * b <= a) {
//     b = b + 1;
// }
// console.log("b = " + b);

// 9-masala va 10-masala
// let a = 50;
// let b = 0;
// let c = 1;
// while (c <= a) {
//     c = c * 3;
//     b = b + 1;
// }
// console.log("b = " + b);

// 11-masala va 12-masala
// let a = 20;
// let b = 0;
// let c = 0;
// while (c < a) {
//     b = b + 1;
//     c = c + b;
// }
// console.log("b = " + b);

// 13-masala va 14-masala
// let a = 3;
// let b = 0;
// let c = 0;
// while (c <= a) {
//     b = b + 1;
//     c = c + 1 / b;
// }
// console.log("b = " + b);

// 16-masala
// let a = 10;
// let b = 10;
// let c = 1;
// let d = 10;

// while (d < 200) {
//     b = b + b * a / 100;
//     d = d + b;
//     c = c + 1;
// }
// console.log("kun:", c);
// console.log("masofa:", d);

// 17-masala
// let a = 37;
// let b = 5;

// let c = 0;
// let d = a;

// while (d >= b) {
//     d = d - b;
//     c = c + 1;
// }
// console.log("Bolinma:", c);
// console.log("Qoldiq:", d);

// 18-masala
// let a = 12345;
// let b = 0;

// while (a > 0) {
//     let c = a % 10;
//     b = b * 10 + c;
//     a = (a - c) / 10;
// }
// console.log("teskarisi", b);

// 21-masala
// let a = 34680;
// let b = false;
// while (a > 0) {
//     let c = a % 10;
//     if (c % 2 === 1) {
//         b = true;
//         break;
//     }
//     a = (a - c) / 10;
// }
// console.log("toq raqam", b);

// 22-masala
// let a = 29;
// let b = true;
// let c = 2;
// while (c * c <= a) {
//     if (a % c === 0) {
//         b = false;
//         break;
//     }
//     c = c + 1;
// }
// console.log("Son tubmi:", b);

// 24-masala
// let a = 34;
// let b = 1;
// let c = 1;
// let d = 0;

// while (d < a) {
//     d = b + c;
//     b = c;
//     c = d;
// }
// console.log("fibonachi son", d === a);

// 25-masala
// let a = 40;
// let b = 1;
// let c = 1;
// let d = 1;
// while (d <= a) {
//     d = b + c;
//     b = c;
//     c = d;
// }
// console.log("eng katta fibonachi ", d);

// 26-masala
// let a = 34;
// let b = 1;
// let c = 1;
// while (c < a) {
//     let temp = c;
//     c = c + b;
//     b = temp;
// }
// console.log("fibonachi 1", b);
// console.log("fibonachi 2", c);
