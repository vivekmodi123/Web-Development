// let div = document.querySelector("div");
// let ul = document.querySelector("ul");
// let lis = document.querySelectorAll("li");

// div.addEventListener("click",function(event){
//     event.stopPropagation();//to stop event bubbling
//     console.log("div was clicked");
// })

// ul.addEventListener("click",function(event){
//     event.stopPropagation();//to stop event bubbling
//     console.log("ul was clicked");
// })

// for(li of lis){
//     li.addEventListener("click",function(event){
//     event.stopPropagation();//to stop event bubbling
//     console.log("li was clicked");
// })
// }


//todo app
// let inp = document.querySelector("input");
// let btn = document.querySelector("button");
// let ul = document.querySelector("ul");

// btn.addEventListener("click",function(){
//     let item = document.createElement("li");
//     item.innerText = inp.value +" ";

//     let delBtn = document.createElement("button");
//     delBtn.classList.add("delete");
//     delBtn.innerText = "delete";

//     ul.appendChild(item);
//     item.appendChild(delBtn);
//     inp.value = "";

// });

// ul.addEventListener("click",function(event){
    // console.log(event.target);//target element which triggered event
    // console.dir(event.target);
    // console.log(`event.target.nodeName=${event.target.nodeName}`);//target element name which triggered event
    // console.log("button clicked");
    // if(event.target.nodeName == "BUTTON"){
    //     let listItem = event.target.parentElement;
    //     // console.log(listItem);
    //     listItem.remove();
    //     console.log("deleted");
    // }
    // else{
    //     console.log("don't delete");
    // }

// })

//simon says game
let gameSeq = [];
let userSeq = [];
let highestScore = 0;
let btns = ["yellow", "red", "green" ,"blue"];

let started = false;
let level = 0;

let h2 = document.querySelector("h2");

document.addEventListener("keypress",function(){
    if(started == false){
        console.log("game started");
        started = true;
    }
    levelUp();
    
});

function gameFlash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },250);
}
function userFlash(btn){
    btn.classList.add("userFlash");
    setTimeout(function(){
        btn.classList.remove("userFlash");
    },250);
}
function levelUp(){
    userSeq = [];
    level++;
    if(level > highestScore){
    highestScore = level-1;
    }
    h2.innerText = `level ${level}`;

    let randIdx = Math.floor(Math.random() * 3) ;
    let randColor = btns[randIdx]; 
    let randBtn = document.querySelector(`.${randColor}`);
    
    // console.log(randIdx);
    // console.log(randColor);
    // console.log(randBtn);
    gameSeq.push(randColor);
    console.log(gameSeq);
    //random btn choose
    gameFlash(randBtn);
   

}

function checkAns(idx){
    // console.log("curr level :", level);

    // let idx = level-1;

    if(userSeq[idx] === gameSeq[idx]){
        if(userSeq.length == gameSeq.length){
            setTimeout(levelUp,1000);
        }
    }else{
        h2.innerHTML = `Game Over! Highest score: ${highestScore} <br> Your score: <b>${level - 1}<b> <br> Press any key to start`;
        document.querySelector("body").style.backgroundColor = "red";
        setTimeout(function(){
           document.querySelector("body").style.backgroundColor = "white";
        },250);

        reset();
       
    }
}

function btnPress(){
    let btn = this;
    userFlash(btn);
    // console.log("button was pressed");
    // console.log(this);

    let userColor = btn.getAttribute("id");
    // console.log(userColor);
    userSeq.push(userColor);

    checkAns(userSeq.length - 1);
}

let allBtns = document.querySelectorAll(".btn");
for(btn of allBtns){
    btn.addEventListener("click",btnPress);
} 

function reset(){
    started = false;
    gameSeq = [];
    userSeq = [];
    level = 0;
   
}