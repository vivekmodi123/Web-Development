//forEach method
// let arr = [1,5,4,3,6,3];
// function print(el){
//     console.log(el);
// }
// arr.forEach(print);
//OR
// arr.forEach(function print(el){
//     console.log(el);
// })
//OR
// arr.forEach((el)=>{
//     console.log(el);
// });
// let array = [{
//     name: "Vivek",
//     marks: 85
// },
// {   name: "Viveka",
//     marks: 86

// },
// {
//     name: "Vivekam",
//     marks: 89
// }];
// array.forEach((student)=>{
//     console.log(student.marks);
//     console.log(student.name);
// })

//map method
// let num = [1,4,7,3,6];
// // let double = num.map(function(el){
// //     return el*2;
// // });
// console.log(double);
// let double = num.map(function(el){});
// console.log(double);
// let students = [{
//     name: "Vivek",
//     marks: 85
// },
// {   name: "Viveka",
//     marks: 86

// },
// {
//     name: "Vivekam",
//     marks: 89
// }];

// let gpa = students.map(function(el){
//             return el.marks/10;
// })

//filter method
// let nums = [2,4,1,5,6,2,7,8,9];
// let even = nums.filter((num)=>( num % 2 == 0 ));

//'every' method
// [1,2,3,4].every((el)=>(el % 2 == 0));//type on console
// [2,4].every((el)=>(el % 2 == 0));//type on console

//'some' method
// [1,2,3,4].some((el)=>(el % 2 == 0));//type on console
// [2,4].some((el)=>(el % 2 == 0));//type on console

//reduce method
//   let finalValue = [1,2,3,4].reduce((result,el)=>{
//     console.log(result);
//     return result+el;
// });
// console.log(finalValue);

//finding maximum element using reduce function
// let nums = [2,3,4,5,3,4,7,8,1,2];
// let max = nums.reduce((max,el)=>{
//     if(el > max){
//         return el;
//     }else{
//         return max;
//     }
// })


//Practice Qs
// let values = [4,66,90,75,70,45,30,-1];
// let isMultiple = values.every((el)=> el % 10 == 0);// or !(el%10)
// console.log(isMultiple);

// function getMin(nums){
//     let min = nums.reduce((min,val)=>{
//     if(min > val){
//         return val;
//     }else{
//         return min;
//     }
//     });
//     return min;
// }

//default parameters
// function sum(a,b = 3){
//     return a+b; 
// };
// sum(9);//type on console

//spread
// let arr = [4,5,3,7,9,3,7,2,1];
// Math.min(arr[0],arr[1],arr[2],arr[3]);//instead we can write following//on console
// Math.min(...arr);//on console
// Math.min(...[4,5,3,7,9,3,7,2,1]);//on console
// Math.min(4,5,3,7,9,3,7,2,1);//on console
// console.log(...arr);//on console
// let str = "vivekmodi";
// console.log(...str);
// console.log(..."vivekmodi");

//spread with array literals
// let arr = [1,4,5,2,3];
// let newArr = [...arr];
// let chars = [..."mbasjdc"];

// let odd = [1,3,5,7,9];
// let even = [2,4,6,8,10];
// let nums = [...odd, ...even];

// spread with array literals
// const data = {
//     email: "abc@gmail.com",
//     password: "abcd"
// };
// const dataCopy = {...data, id:123, country: "India"};
// let obj1 = {...[1,4,3,2,5,6],id: 345};
// let obj2 = {..."hello"};

//rest
// function sum(...args){
    
//     for(let i=0; i<args.length; i++){
//         console.log(`you gave us : ${args[i]}`);
//     }
//     console.log(args.length);
//     return args.reduce((add,el)=> add+el);
// };

// function min(a, b, c, d){
//     console.log(arguments);//arguments = [a,b,c,d]
//     console.log(arguments.length);
//     arguments.push(67);//error since arguments is not an array
// }

// function min(){
//     console.log(arguments);//arguments = [a,b,c,d]

// };
// function sum(){//error since arguments is not an array reduce method can't be applied
//     return arguments.reduce((add,el)=> add+el);
// };

// function min(msg,...args){
//     console.log(msg);
//     console.log(args);
//     return args.reduce((min,el)=>{
//         if(min > el){
//             return el;
//         }else{
//             return min;
//         }
//     });
// }

//desructuring
// let names = ["dfjkn", "wuavkjdn", "fuwkhckx", "yufkajbdz"];
// //let winner = names[0]; let runnerup = names[1]; ///instead we can write
// let [winner,runnerup, ...others] = names;//others = ["fuwkhckx", "yufkajbdz"];

//destructuring on objects
// const student = {
//     name: "Vivek",
//     class: 9,
//     age: 19,
//     subjects: ["hindi","eng","maths"],
//     username: "vivek1223",
//     password: 1234,
//     city: "Delhi"
// };
// // let username = student.username;
// // let password = student.password;//instead we can write
// let {username:user, password:pass,city = "Mumbai"} = student;

// const consum = {
//     name: "vfjdm",
//     age: 40,
//     address: "gcyds",
//     id: "uecgjshd384",
// };

// let {name:cons_name, address:cons_addr,city:cons_city="Mumbai"} = consum;

// Assinment questions
//Q1
// const arrAvg = (...arr) => {
//    let sum = arr.reduce((sum_of_square,el)=>(
//         sum_of_square + el*el
//     ));
//     console.log(sum/arr.length)

// }//or
// let nums = [1,2,3,4,5];
// const square = nums.map((el)=>{
//     return el*el;
// })
// const sum = square.reduce((sumOfSquares,el)=>{
//     return sumOfSquares + el;
// })
// let avg = sum/nums.length;
// console.log(avg);

//Q2
// let arr = [1,2,3,4,5,6];
// const newArr = arr.map((el)=>{
//     return el+5;

// })
// console.log(newArr);

//Q3
// let words = ["yhd", "uyefhdn", "rejhd", "ygehdbn"]
// let capital = words.map((el) => (el.toUpperCase()));
// console.log(capital);

//Q4
let anyArr = [1,2,3,4,6,7];
function doubleAndReturnArgs(arr,...others){
    let ans = others.map(function(el){
        return el*el;
    });
     finalans = [...arr, ...ans];
    return finalans;
};
doubleAndReturnArgs(anyArr,2,3,4,6,8,1,10,5,68,9);

//Q5
// let object1 = {
//     name1: "raghav",
//     age1: 30,
//     username1: "uyehjdn45556",
//     email1: "yhcsgd"
// }
// let object2 = {
//     name2: "madhav",
//     age2: 32,
//     username2: "vfzhcn32544",
//     email2: "ygjhncx"
// }
// function mergeObjects(obj1, obj2){
//     let newObj = {...obj1, ...obj2};//you must keep your keys unique for the spread to work as intended or the keys' values will be overwritten
//     return newObj;
// }
// console.log(mergeObjects(object1, object2));