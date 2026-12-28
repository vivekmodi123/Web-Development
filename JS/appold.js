// console.log("hello world!");
// let a=39;
// let b=38;
// console.log("sum is :",a+b);
// let pencilPrice = 10;
// let eraserPrice = 5;
// // let output =;
// console.log(`your bill is ${pencilPrice + eraserPrice} rupees`);
// let size =  'S';

// if(size == 'XL'){
//     console.log("Price=Rs.250");
// }
// else if(size == 'L'){
//     console.log("Price=Rs.200");
// }
// else if(size == 'M'){
//     console.log("Price=Rs.100");
// }
// else{
//     console.log("Price=Rs.50");
// }

// let marks = 31;

// if(marks >= 33){
//     if(marks >= 80){
//         console.log("O");
//     }
//     else{
//         console.log("A");
//     }
// }
// else{
//     console.log("better luck next time!");
// }

// let str = "ahel";

// if((str[0] === 'a') && (str.length > 3)){
//     console.log('good string');
// }
// else{
//     console.log('not a good string');
// }

// let day = 5 ;

// switch(day){
//     case 1:
//         console.log("it's monday.");
//         break;
//     case 2:
//         console.log("it's tuesday.");
//         break;
//     case 3:
//         console.log("it's wednesday.");
//         break;
//     case 4:
//         console.log("it's thursday.");
//         break;
//     case 5:
//         console.log("it's friday.");
//         break;
//     case 6:
//         console.log("it's saturday.");
//         break;
//     case 7:
//         console.log("it's sunday.");
//         break;
//     default:
//         console.log("what nonsense you have entered!");
// }


// let firstName = prompt('enter your first name:');
// console.log(firstName);
// let lastName = prompt('enter your last name:');
// console.log(lastName);
// // let fullName = firstName + ' ' + lastName;
// console.log("hello",firstName + ' ' + lastName,"!");

// // let num = -60890;

// // if (num % 10 == 0){
// //     console.log("good");
// // }
// // else{
// //     console.log("bad");
// // }

// let name = prompt("enter your name:");
// let age = prompt("enter your age:");
// alert(`${name} is ${age} years`);

// let a = 34;
// let n = 4;

// console.log("price is" + (a+n) +"rupees");

// const user = "Alice";

// console.log("User:",user);
// alert("User:",user);
// prompt("User:",user);

// let quarter = 2;

// switch(quarter){
//     case 1:
//         console.log("January,February,March");
//         break;
//     case 2:
//         console.log("April,May,June");
//         break;
//     case 3:
//         console.log("July,August,September");
//         break;
//     case 4:
//         console.log("October,November,December");
//         break;
//     default:
//         console.log("Not such a month or quarter ");
//         break;
// }

// let str = "Aheld;f";

// if ((str[0] == 'A' || str[0] == 'a') && str.length > 5 ){
//     console.log(str,"is a golden string");
// }
// else{
//     console.log(str,"is not a golden string");
// }


// let a = 60;
// let b = 8;
// let c = 0;

// if (a>=b && a>=c){
//     console.log(a, "is the greatest");
// }
// else if (b>=c){
//     console.log(b, "is the greatest");
// }
// else{
//     console.log(c, "is the greatest");
// }


// let first = 478521;
// let sec = 32;

// if(first % 10 == sec % 10){
//     console.log("well done");
// }
// else{
//     console.log("you did wrong");
// }

// let password = prompt("enter your password");
// let newpass = password.trim();
// console.log(newpass); 

// let name = prompt("enter your name:");
// let capName = name.toUpperCase();
// console.log(capName);
// let errMsg = "error";
// console.log(errMsg.toUpperCase());

// let msg = "ILoveCoding";
// msg.indexOf("Love");

// let msga = "   anything  ";
// let newMsg = msga.trim().toUpperCase();
// console.log(newMsg);

// let str = "ILoveCoding";
// console.log(str.slice(2));

// let msg = "help!";
// newM = msg.trim();
// newM = newM.toUpperCase();
// console.log("this is new message:",newM);
// console.log(msg.trim().toUpperCase())

// let name = "ApnaCollege";
// console.log(name.slice(4,9));
// console.log(name.indexOf("na"));
// console.log(name.replace("Apna","Our"));

// let newName = name.slice(4,name.length);
// newName = newName.replace("l","t","e","a");
// console.log(newName);
// newName = newName.replace("l","t");
// console.log(newName);
// console.log(name.slice(4,name.length).replace("l","t"));

// let students = ["aman","shradha","rajat"];
// console.log(students[0]);

// let cars = ['audi','bmw','tata','maruti'];
// console.log(cars);
// cars.pop();
// console.log(cars);


// let arra = [7,9,0,-2];
// let n = prompt("enter value of n:");
// console.log(arra.slice(0,n));

// let arra = [7,9,0,-2];
// let n = prompt("enter value of n:");
// console.log(arra.slice(-n));

// let str = "";
// if (str.length == 0){
//     console.log("null string");
// }
// else{
//     console.log("string has some value");
// }

// let str = "heWvzbfdlGHloTtVWEasvbabgcFWEQcnsgfyv,xkrFk%^89e65gxx3q2";
// let index = prompt("enter the index:")
// if (str[index]>='a' && str[index]<='z'){
//     console.log(" lowercase ")
//     console.log(str[index]);
// }
// else{
//     console.log("not a lowercase ");
//      console.log(str[index]);
// }


// let str ="    befKUYLIGvigvP  ugf      ";
// let strcopy = str.trim();

// let arr = ["hello",27,56.8,true];
// let search = prompt("enter what you want to search: ");
// if (arr.includes(search) == true ){
//     console.log("element exists");
// }
// else{
//     console.log("element does not exist");
// }


// for(let i=2;i<=1000;i=i+2){
//         console.log(i);   
// }

// let table = parseInt(prompt("enter the number for table:"));
// for(let i = 1; i <= 10; i++){
//     console.log(`${table} * ${i} = ${table*i}`);
// }

// for(let i=1;i<=3;i++){
//     console.log(`outer loop${i}`);
//     for(let j=1;j<=3;j++){
//         if(j==3){
//             break;
//         }
//     console.log(j);
// }
// }

// let i = 1;
// while(i<=5){
//     console.log(i);
//     i++;
// }

//a simple game for user to enter the favourit movie of the programmer
// let favmove = prompt('enter the favourite movie:');
// while(favmove!="Avatar" && favmove!="quit"){
//     console.log("wrong!");
//     favmove = prompt('enter the favourite movie or enter "quit" to leave:');     
// }
// if(favmove=="Avatar"){
//     console.log("you are right");
// }
// else{
//     console.log("better luck next time!")
// }

// let fruits = ["mango","apple","banana","litchi","orange"];

// for(let i=fruits.length-1; i>=0 ;i--){
//     console.log(i,fruits[i]);
// }

// let heroes = [["ironman","spiderman","thor"],["superman","wonder woman","flash"]];
// for(let i=0; i<heroes.length; i++){
//     console.log(`List #${i}`);
//     for(let j=0; j<heroes[i].length; j++){
//         console.log(heroes[i][j]);
//     }
// }

// let fruits = ["mango","apple","banana","litchi","orange"];

// for (fruit of fruits){
//     console.log(fruit);
// }

// for(abc of "apnacollege"){
//     console.log(abc);
// }

let heroes = [["ironman","spiderman","thor"],["superman","wonder woman","flash"]];

// for(list of heroes){
//     console.log(list);
//     for(hero of list){
//         console.log(hero);
//     }
// }