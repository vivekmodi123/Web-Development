// function one(){
//     return 1;
// }

// function two(){
//     return one() + one();
// }

// function three(){
//     let ans = two() + one();
//     console.log(ans);
// }

// three();

// let a = 25;
// console.log(a);
// let b = 10;
// console.log(b);
// console.log(a+b);

// let h1 = document.querySelector("h1");

// setTimeout(()=>{
//     h1.style.color = "red";
// },1000);

// setTimeout(()=>{
//     h1.style.color = "orange";
// },2000);

// setTimeout(()=>{
//     h1.style.color = "green";
// },3000);

// instead we can write
// function changeColor(color,delay){
//     setTimeout(()=>{
//     h1.style.color = color;
//     },delay);
// }

// changeColor("red",1000);
// changeColor("orange",1000);//if all three were 1000,all would get executed at the same time and the last one will show up
// changeColor("green",1000);

//instead we can write
// function changeColor(color, delay, nextColorChange){
//     setTimeout(()=>{
//     h1.style.color = color;
//     if(nextColorChange) nextColorChange();
//     },delay);
    
// }

// changeColor("red",1000, ()=>{
//     changeColor("orange",1000,()=>{
//         changeColor("green",1000,()=>{
//             changeColor("pink",1000);
//         });
//     });
// });
// callbacks nesting - callback hell above

//callbacks nesting - callback hell below
// function saveDataToDB(data, success, failure){//success,failure-->callbacks
//     let internetSpeed = Math.floor(Math.random() * 10 + 1);
//     if(internetSpeed > 4){
//         // console.log("data saved:",data);
//         success();
//     }else{
//         // console.log("weak connection, data not saved.")
//         failure();
//     }
// }

// saveDataToDB(
//     "Vivek Modi",
//     ()=>{
//     console.log("success! data saved");//if success,execute following function 
//         saveDataToDB(
//             "age = 19",
//             ()=>{
//             console.log("success2: your age saved")//if success,execute following function 
//                 saveDataToDB(
//                     "gender = male",
//                     ()=>{
//                         console.log("success3: your age saved");
//                     },
//                     ()=>{
//                         console.log("failure3: your age not saved");
//                     }
//                 )
//         },
//             ()=>{
//             console.log("failure2:age not saved");
//         });
//     },
//     ()=>{
//     console.log(" failure! weak connection, data not saved.");
//     } 
// );
// callbacks nesting - callback hell above


//using Promises
// function saveDataToDB(data){
//     return new Promise((resolve, reject)=>{//resolve->success, reject->failure
//             let internetSpeed = Math.floor(Math.random() * 10) + 1;
//             if(internetSpeed > 4){
//                 resolve("success! data saved");
//             }else{
//                 reject("failure! data not saved");
//             }
//     }); 
// }
// let request = saveDataToDB("hello world");
// // console.log(request);//request -> promise object
// request.then(()=>{
//     console.log("promise resolved");
//     console.log(request);
// })
// .catch(()=>{
//     console.log("promise rejected");
// }); 
// 
// or
//
// saveDataToDB("hello world")
// .then(()=>{
//     console.log("promise resolved");
    
// })
// .catch(()=>{
//     console.log("promise rejected");
//     console.log(request);//request --> promise object

// });

//improved version using promises
// function saveDataToDB(data){
//     return new Promise((resolve,reject)=>{
//         let internetSpeed = Math.floor(Math.random() * 10) + 1 ;
//         if(internetSpeed > 4){
//             resolve("success, data was saved");
//         }else{
//             reject("failed, weak connection");
//         }
//     });
// }

// saveDataToDB("Vivek")
// .then(()=>{//if saveDataToDB("Vivek") resolved,execute then()
//     console.log("data1 saved");
//     saveDataToDB("Modi")
//     .then(()=>{//if saveDataToDB("Vivek") and saveDataToDB("Modi") resolved,execute then()
//         console.log("data2 saved");
//     })
// })
// .catch(()=>{//if saveDataToDB("Vivek") rejected,execute catch()
//     console.log("promise rejected");
// })
//or using promise chaining
// let promise =  saveDataToDB("Vivek");
// promise
// .then((result)=>{
//     console.log("data1 saved");
//     console.log("result:",result);
//     return saveDataToDB("Modi");//this saveDataToDB("Modi") is returned to then as promise
// })
// .then((result)=>{//this then is then of the promise returned to then above
//         console.log("data2 saved");
//         console.log("result:",result);
//         return saveDataToDB("son of");
// })
// .then((result)=>{//this then is then of the promise returned to then above
//     console.log("data3 saved");
//     console.log("result:",result);
// })
// .catch((error)=>{//if any data not saved , execute catch()
//     console.log("promise rejected");
//     console.log("error:",error);
// })


//applying promises to color callback hell
let h1 = document.querySelector("h1");

function changeColor(color, delay){
    return new Promise((resolve, reject)=>{
        setTimeout(()=>{
            h1.style.color = color ;
            resolve("color changed!");
        },delay);
    
    });
}

let request = changeColor("green",5000);
request
.then((result)=>{
    console.log("green implemented");
    return changeColor("red",5000);
    console.log(result);
})
.then((result)=>{
    console.log("red implemented");
    changeColor("black",5000);
    console.log(result);
})
.catch((error)=>{
    console.log("failed");
    console.log(error);
;})
