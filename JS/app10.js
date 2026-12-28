// let btn = document.querySelector("button");
// console.dir(btn);

// btn.onclick = function(){
//     console.log("button was clicked");
//     alert("button was clicked");
// }

// function sayHello(){
//     console.log("hello");
// }
// function sayName(){
//     console.log("vivek modi");
// }
// btn.onclick = sayHello;

// let btns = document.querySelectorAll("button");
// for(btn of btns){
    // btn.onclick = sayHello;//don't use () with sayHello as we're assigning the function name and if we use (), it means we want it to be executed here
    // btn.onmouseenter = function(){
    //     console.log("you entered a button");
    // };
//     btn.addEventListener("click",sayHello);
//     btn.addEventListener("click",sayName);
//     btn.addEventListener("dblclick",sayHello);
// }

//generatin a random color
// let btn = document.querySelector("button");

// btn.addEventListener("click",function(){
//  let h3 = document.querySelector("h3");
//  let randomColor = getRandomColor();
//  h3.innerText = randomColor;

//  let div = document.querySelector("div");
//  div.style.backgroundColor = randomColor;

//  console.log("color updated");

// });

// function getRandomColor(){
//     let red = Math.ceil(Math.random()*255) ;
//     let green = Math.ceil(Math.random()*255) ;
//     let blue = Math.ceil(Math.random()*255) ;

//     let color = `rgb(${red},${green},${blue})`;
//     return color;

// }


// let p = document.querySelector("p");
// p.addEventListener("click",function(){
//     console.log("para was clicked");
// });

// let box = document.querySelector(".box");
// box.addEventListener("mouseenter",function (){
//     console.log("mouse inside box");
// });


// let btn = document.querySelector("button");
// btn.addEventListener("click",function hr(){
//     console.log(this);
// });

// let btn1 = document.querySelector(".btn1");
// btn1.addEventListener("click",hr);//hr is a local function of the previous eventlistener so hr is not defined here.for it, we can create a global function and use it as a callback


// let h1 = document.querySelector("h1");
// h1.addEventListener("click",changeColor);//color changes
// let h3 = document.querySelector("h3");
// h3.addEventListener("click",changeColor);//color changes
// let p = document.querySelector("p");
// p.addEventListener("click",changeColor());//undefined since changeColor() function is executed and this(window) has no such style objject 


// function changeColor(){
//     console.log(this.innerText);

//     this.style.color = "red";
// }


// btn.addEventListener("click",function(event){//works
//     console.log(event);
// })

// btn.addEventListener("click",function(evt){
//     console.log(evt);//event is defined and default argument but eve,ev,evt must be first passed as argument and then used
// })

// let inp = document.querySelector("input");
// // inp.addEventListener("keyup",function(){
// //     console.log(event);
// //     console.log("key was pressed");
// // })
// inp.addEventListener("keydown",function(){
//     console.log("key=",event.key);
//     console.log("keyCode=",event.code);

//     console.log("key was released");

// })

// let form = document.querySelector("form");
// form.addEventListener("submit",function(){//type event or not inside() ,it is default
//      event.preventDefault();
    // console.log("form submitted");
    // alert("form submitted");
    // event.preventDefault();//u can write it above console.log() or here ,both would have the same effect but it is better to type above.
    // let inp = document.querySelector("input");
    // console.dir(inp);
    // console.log(inp.innerText);//doesn't show
    // console.log(inp.value);//works
    // let user = document.querySelector("#user");
    // let pass = document.querySelector("#pass");
    // console.log(user.value);
    // console.log(pass.value);

    // alert(`hi ${user.value}, your password is set to ${pass.value}`);
    // console.dir(form);
    // let user = this.elements[0];// or form.elements
    // let pass = this.elements[1];// or form.elements
    // console.log(user.value);
    // console.log(pass.value);
    // console.log(form.elements[1]);
    // console.log(form.elements);
// });

// let user = document.querySelector("#user");
// user.addEventListener("change",function(){
//     console.log("change event");
//     console.log("final value=", this.value);

// });

// user.addEventListener("input",function(){
//     console.log("input event");
//     console.log("final value=", this.value);

// });

// let inp = document.querySelector("input");
// let p = document.querySelector("p");

// inp.addEventListener("input",function(){
//     console.log(this.value);//or inp.value
//     p.innerText = this.value;//or inp.value
// })


// let div = document.querySelector("div");
// div.addEventListener("mouseout",function(){
//     console.log("you left the element");
// })

// let inp = document.querySelector("input");
// inp.addEventListener("keypress",function(){
//     console.log("you pressed a key");
// })

let div = document.querySelector(".first");
div.addEventListener("scroll",function(){
    console.log("you scrolled");
})