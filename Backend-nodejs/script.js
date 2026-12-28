// let n=8;
// for(let i=1;i<n;i++){
//     console.log("hello Vivek",i);
// }
// console.log("bye");

// let args = process.argv;
// //args[0] = executable path for node
// //args[1] = current directory and folder path

// for(let i=2;i<args.length;i++){
//     console.log("welcome",args[i]);
// }

// const math = require("./math");//if exports.module doesn't return anything or there is no module.exports in the required file, an empty object is returned
// console.log(math);
// console.log(math.sum(3,8));
// console.log(math.prod(77,88));
// console.log(math.PI);

//--------------------------------------------------------

//for module.exports requiring directories

// const info = require("./Fruits");
// console.log(info);
// console.log(info[0].name);
// console.log(info[0].color);
// console.log(info[1].name);
// console.log(info[1].color);

//------------------------------
//learning usage of import vs require
//package.json file for script.js
//modify type to make it module for import

// import { sum, PI } from "./math.js";
// console.log(sum(3,22));
// console.log(PI);

import { generate } from "random-words";
console.log(generate());
