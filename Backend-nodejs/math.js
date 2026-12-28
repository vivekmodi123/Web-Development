// const sum = (a,b) => a+b;
// const prod = (a,b) => a*b;
// const PI = 3.14;
// const g = 9.8;

// // module.exports = 123;
// // module.exports = "hello";
// // let obj = {
// //     sum : sum,
// //     prod : prod,
// //     PI : PI,
// //     g : g
// // } 
// // module.exports = obj;
// //or
// module.exports = {
//     sum : sum,
//     prod : prod,
//     PI : PI,
//     g : g
// };

//or

// module.exports.sum = (a,b) => a+b;
// module.exports.prod = (a,b) => a*b;
// module.exports.PI = 3.14;
// module.exports.g = 9.8;

//or
// exports.sum = (a,b) => a+b;
// exports.prod = (a,b) => a*b;
// exports.PI = 3.14;
// exports.g = 9.8;//but if we use exports = 44,'exports' is treated as a variable and it doesn't work
//------------------------------------

//learning usage of import vs require
export const sum = (a,b) => a+b;
export const prod = (a,b) => a*b;
export const PI = 3.14;
export const g = 9.8;

