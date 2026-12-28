// const student = {
//     name: "Vivek",
//     age: 19,
//     eng: 95,
//     math: 93,
//     phy: 97,
//     getAvg(){
//         console.log(this);
//         let avg = (this.math+this.eng+this.phy)/3;
//         console.log(`${this.name} got avg marks = ${avg}`);
//     }

// };

// function getAvg(){
//         console.log(this);
// }

// console.log("hello");
// console.log("hello");
// let a = 6;
// try{
//     console.log(a);
// }
// catch(error){
//     console.log("a is not defined");
//     console.log(error);
// }
// console.log("hello2");
// console.log("hello2");


//arrow function
// const sum = (a,b) => {
//     console.log(a+b);
// };
//calling function
// sum(56,87);
//finding what is sum, write on console
// sum;//it doesn't show it is a function(classic) as it's an arrow funcn

// const cube = (n) => {
//     return n*n*n;
// };
// const pow = (a,b) =>{
//     return a**b;
// };
//implicit return in arrow function
// const mul = (a,b) => (
//     a*b
// );
// const sum = (a,b) =>(a+b);
// const cube = (n) =>(n*n*n);

//setTimeout function
// console.log("hi there!");
// setTimeout(() => {
//     console.log("Apna college");
// },4000);
// console.log("welcome to");

//setInterval
// let id = setInterval(function(){
//     console.log("Vivek Modi");
// },2000);

// clearInterval(id);

// const student = {
//     name: "Vivek",
//     marks: 95,
//     property: this,
//     // getName: function(){
//     //     console.log(this.name);
//     // },
//     // getMarks: () => {
//     //     console.log(this.marks);
//     // },
//     getInfo1 : function(){  
//         setTimeout(()=>{
//             console.log(this);//student object
//         },2000); 
//     },
//     getInfo2: function(){  
//         setTimeout(function(){
//             console.log(this);//window object
//         },2000);
//     } 
// };


// Practice Qs
// const square = n => (
//     n*n
// )
// console.log(square(9));

// let id = setInterval(function(){
//     console.log("hello");
// },2000);

// setTimeout(()=>{
//     clearInterval(id);
//     console.log('"clearInterval" ran');
// },10000);


// const arrayAverage = arr => {
//     let sum = 0;
//     for(let i=0; i<arr.length; i++){
//         sum += arr[i];
//     }
//     let avg = sum / arr.length;
//     return avg;
// };

// const isEven = n => (
//     n % 2 == 0
    
// );

// const object = {
//     message : 'Hello, World!',

//     logMessage(){
//         console.log(this.message);
//     }
// };
// setTimeout(object.logMessage,1000);

// let length = 4;
// function callback(){
//     console.log(this.length);
// }
// const object = {
//     length : 5,
//     method(callback){
//         callback();
//     }
// };
// object.method(callback,1,2);

const profile = {
  name: 'Alex',
  getName() {
    console.log(this.name);
  }
};

const retrieveName = profile.getName;
retrieveName();
