//async function and using async keyword
// async function greet(){
//     abc.abc();//gives error
//     return "hello!";
// }

// async function greet(){
//   throw "weak connection";
//     // return "hello!";
// }
// let hello = greet();
// hello
// .then((result)=>{
//     console.log("promise resolved");
//     console.log("result : ",result);
// })
// .catch((err)=>{
//     console.log("promise rejected");
//     console.log("reason of error:",err);
// });

// let demo = async ()=>{ 
//     return 5;//5-->number

// }


//await keyword
// function getNum(){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             let num = Math.floor(Math.random() * 10) + 1;
//             console.log(num);
//             resolve();
//             // return num;
//         },1000);
        
//     })
// }

// async function demo(){
//    await getNum();//    await getNum();
//    await getNum();
// }

//using async and await 
// let h1 = document.querySelector("h1");

// function changeColor(color, delay){
//     return new Promise((resolve, reject)=>{
//         setTimeout(()=>{
//             h1.style.color = color ;
//             resolve("color changed!");
//         },delay);
    
//     });
// }

// let request = changeColor("green",5000);
// request
// .then((result)=>{
//     console.log("green implemented");
//     return changeColor("red",5000);
// })
// .then((result)=>{
//     console.log("red implemented");
//     changeColor("black",5000);
// })
// .catch(()=>{
//     console.log("failed");
// ;})
// function changeColor(color, delay){
//     return new Promise((resolve, reject)=>{
//         setTimeout(()=>{
//             let num = Math.floor(Math.random()*10)+1;
//             if(num>3){
//                 reject();
//             }
//             h1.style.color = color ;
//             resolve("color changed!");
//         },delay);
    
//     });
// }

// async function demo(){
//    await changeColor("red",2000);
//    await changeColor("green",2000);
//    await changeColor("purple",2000);
//    await changeColor("pink",2000);
// }
// demo();

//APIs
// let jsonData = '{"fact":"Some notable people who disliked cats:  Napoleon Bonaparte, Dwight D. Eisenhower, Hitler.","length":89}';
// let validRes = JSON.parse(jsonData);
// console.log(validRes);

// let student = {
//     name : "vivek",
//     marks: 95
// };
// let any = JSON.stringify(student);
// //call any on console like -- any

//first api request
// let url = "https://catfact.ninja/fact";
// fetch(url)//returns a promise on which we use then and catch
// .then((response)=>{
//     console.log(response);
// })
// .catch((error)=>{
//     console.log("error:",error);
// });

//first api request using async and await
// let url = "https://catfact.ninja/fact";

// async function getFacts() {
//     // let res = await fetch(url);// without await, a promise is returned with result undefined because of async nature JS prints the response with result undefined
//     // console.log(res);

//     try{
//         let res1 = await fetch(url);
//         let data1 = await res1.json();
//         console.log("data1:",data1);

//          let res2 = await fetch(url);
//         let data2 = await res2.json();
//         console.log("data2:",data2);
//     }catch(err){
//         console.log("error",err);
//     }

//     console.log("bye");
// }