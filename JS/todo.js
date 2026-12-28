// let todo = [];
// let req = prompt("type what you want to do:");
// let task;

// while(true){
//     if(req == "quit"){
//         console.log("quitting app.");
//         break;
//     }

//     else if(req == "list"){
//         console.log("-------------------");
//         if(todo.length == 0){
//             console.log("nothing to show now!");
//             console.log("-------------------");
//             break;
//         }else{
//             for(let i=0; i<todo.length; i++ ){
//                 console.log(i,todo[i]);
//             }
//             console.log("-------------------");
            
//         } 
        

//     }

//     else if(req == "add"){
//         task = prompt("type what you want to add:");
//         todo.push(task);
//         console.log("task added");
        
        
//     }

//     else if(req == "delete"){
//         let idx = prompt("enter the task index you want to delete");
//         todo.splice(idx,1);
//     }

//     else{
//         console.log("wrong request");
//     }

//     req = prompt("type what you want to do:");
    
// }

// let arr = [1,2,3,4,5,6,2,3];
// let num = 2;

// for(let i=0; i<arr.length; i++){
//     if(arr[i] == num){
//         arr.splice(i,1);
//     }
// }

// for(element of arr){
//     console.log(element);
// }

// let number = 287152;
// let sum = 0;
// while(number>0){
//     digit = number % 10;
//     console.log(`digit = ${digit}`);
//     number = number - digit;
//     number /= 10;
//     console.log(`number = ${number}`);
//     sum+=digit;
//     console.log(`sum = ${sum}`);
//      apply Math.floor() function to get integer quotient for +ive integers or Math.trunc() for all integers
// }

// let number = 287152;
// let count = 0;
// while(number != 0){
//     digit = number % 10;
//     console.log(`digit = ${digit}`);
//     number = number - digit;
//     number /= 10;
//     console.log(`number = ${number}`);
//     count++;
// }

// let num = 7;
// let fact = 1;

// for(let i=1; i<=0; i++){
//     fact *= i;
// }


let arr = [1,1,1,1];
let max = arr[0];

for(let i=1; i<arr.length; i++){
    if(max < arr[i]){
        max = arr[i];
    }
}
