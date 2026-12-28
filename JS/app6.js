// function hello(){
//     console.log("hello");
// }
// hello();

// function printName(){
//     console.log("Vivek Modi");
// }
// printName();

// function print1to5(){
//     for(let i=1; i<=5; i++){
//         console.log(i);
//     }
    
// }
// print1to5();

// function isAdult(){
//     let age = prompt("enter your age:");
//     if(age < 18){
//         console.log("you are not adult.");
//     }
//     else{
//         console.log("you are adult.");
//     }
// }


// function printPoem(){
//     console.log("Twinkle twinkle, little star.");
//     console.log("How I wonder what you are!");
//     console.log("Up above the world so high");
//     console.log("Like a diamond in the sky.");

// }


// function dice(){
//     let outcome = Math.floor(Math.random() * 6) + 1;
//     console.log(outcome);
// }
// dice();

// function printInfo(name,age){
//     console.log(`${name}'s age is ${age}`);
// }
// printInfo("Vivek",19);
// printInfo("Tejas",17);
// printInfo(14);


// function calcSum(num1,num2){
//    let sum = num1 + num2;
//    console.log(sum);
// }
// sum(56,98);

// function calcAvg(a,b,c){
//     let avg = (a+b+c)/3;
//     console.log(avg);
// }

// function table(n){
//     for(let i=1; i<=10; i++){
//         console.log(n*i);
//     }
// }

// function sum(a,b){
//     return a+b;
// }
// console.log(sum(56,94));

// function isAdult(age){

//     if(age < 18){
//         return "adult";
//     }
//     else{ 
//         return "not adult";
//     }
    
// }

// function calcSum(n){
//     let sum = 0;
//     for(let i=1; i<=n; i++){
//         sum += i;
//     }
//     return sum;
// }

// let arr = [34,"BarProp","bajjsbkjbvb","hvbajbvjabvjbvvb",null,"jabjvknbfkdiajjaoebn"];
// function concat(str){
//     let result = "";
//     for(let i=0; i<str.length; i++){
//         result += str[i];
//     }
//     return result;
// }

// console.log(concat(arr));


//function scope---->
// let sum = 47;
// function calSum(a,b){
//     let sum = a+b;
//     console.log(sum);
    
// }
// calSum(3,5);
// console.log(sum);


//block scope--->
// let alpha = 1;
// switch(alpha){
//     case 1:let str1 = "jsbvh";
//         console.log(str1);
//     case 4:let str4 = "jsbvh";
        
// }
// console.log(str4);



//lexical scope---->
// function out(){
//     let x = 5;
//     let y = 6;
//     function inner(){//function scope
//         let a = 7;
//         console.log(x);
//     }
//     inner();
//     console.log(a);//cannot be outside its function
// }


//practice q.-->
// let greet = "hello";

// function changeGreet(){
//     let greet = "namaste";
//     console.log(greet);//namaste
//     function innerGreet(){
//         console.log(greet);//namaste
//     }
// }
// console.log(greet);//hello
// changeGreet();//namaste


//function expression--->
// let sum = function(a,b){
//     return a+b;
// }
// sum;                         //to call variable,write on the console
// sum(3,7);                    //to call function,write on the console
// let hello = function(){
//     console.log("hello");
// }
// hello = function(){          //updating value of hello function
//      console.log("namaste");
// }

//higher order functions--->
// function multipleGreet(func,count){
//     for(let i=1; i<=count; i++){
//         func();
//     }
// }
// let greet = function(){
//     console.log("hello");
// }
// multipleGreet(greet,7);
// multipleGreet(function(){console.log("namaste");console.log("hi");},6);

// function oddEvenTest(request){
//     if(request == "odd"){
//         let odd = function(n){
//             console.log(!(n%2 == 0));
//         }
//            return odd;
//     }
//     else if(request == "even"){
//         let even = function(n){
//             console.log(n%2 == 0);
//         }
//            return even;
//     }
//     else{
//         console.log("wrong request!");
//     }
// }
// let request = "odd";
// let func = oddEvenTest(request) ;//storing the odd function
//  request = "even";
// let func1 = oddEvenTest(request) ;//storing the even function

// const calculator = {
//     num : 55,
//     add : function(a,b){
//         return a+b;
//     },
//     sub : function(a,b){
//         return a-b;
//     },
//     mul : function(a,b){
//         return a*b;
//     }
// };

function getlarge(arr){
    let request = prompt("enter a number:");
    let greatnum = [];
    for(let i=0; i<arr.length; i++){
        if(arr[i] > request){
            greatnum.push(arr[i]);
        }
    }
    return greatnum;
}


function uniqueChar(string){
    let ans = "" ;
    for(let i=0; i<string.length; i++){
        let char = string[i];
        if(ans.indexOf(char) == -1){
             ans  += string[i];
        }
    }   

    return ans;   
}

function longestName(countryNames){
    let output = countryNames[0];
    for(let i=1; i<countryNames.length; i++){
        if(output.length < countryNames[i].length){
            output = countryNames[i];
        }
    }
    return output;
}

function vowelCounter(string){
    let count = 0;
    for(let i=0; i<string.length; i++){
        if(string[i] == "a" || string[i] == "e" || string[i] == "i" || string[i] == "o" || string[i] == "u" || string[i] == "A" || string[i] == "E" || string[i] == "I" || string[i] == "O" || string[i] == "U"){
            count++;
        }
    }
    return count;
}

//function to generate the number within a range
function generateRandom(start,end){
    let diff = (end - start) + 1;
    let output = Math.floor(Math.random() * diff) + start;
    return output;
}
