

// async function getFacts(){
//     let res = await axios.get(url);
//     console.log(res);
// }

// let btn = document.querySelector("button");
// btn.addEventListener("click",async ()=>{
//    let fact = await getFacts();
//    console.log(fact);

//    let p = document.querySelector("#result");
//    p.innerText = fact;
// });

// let url = "https://catfact.ninja/fact";

// async function getFacts() {
    
//     try{
//         let res1 = await axios.get(url);
//         return res1.data.fact;
//         // console.log("data:",res1.data.fact);

//         // let res2 = await axios.get(url);
//         // console.log("data:",res2.data.fact);
//     }catch(err){
//         // console.log("error",err);
//         return "no data found";
//     }

//     // console.log("bye");
// }




//using dog api
// let url2 = "https://dog.ceo/api/breeds/image/random";

// async function getPictures(){
//     try{
//         let response = await axios.get(url2);
//         return response.data.message;
//     }catch(err){
//         return "something wrong happened";
//     }
// }

// let btn2 = document.querySelector("#btn2");
// btn2.addEventListener("click",async()=>{
//     let link = await getPictures();
//     console.log(link);

//     let img = document.querySelector("#dogimg");
//     img.setAttribute("src",link);
// });

//sending headers using axios
// const url = "https://icanhazdadjoke.com/";

// async function getJokes(){
//     try{
//         const config = {headers:{Accept:"application/json"}};

//         let res = await axios.get(url,config);
//         console.log(res.data);
//     } catch(err){
//         console.log("error found");
//     }
// }

//updating query strings
// let url = "http://universities.hipolabs.com/search?name=";


//  async function getColleges(country) {
//     try{
//         let res = await axios.get(url + country);
//         return res.data;
//     } catch(err){
//         return err;
//     }
//  }

//  let btn = document.querySelector("#btn");
//  btn.addEventListener("click",async ()=>{

//     let country = document.querySelector("input").value;
//     console.log(country);
//     let colArr = await getColleges(country);
//     show(colArr);

//  });

//  function show(colArr){

//         let ul = document.querySelector("ul")
//         ul.innerText = "";
//     for(col of colArr){
//         console.log(col);

//         let li = document.createElement("li");
//         ul.appendChild(li);
//         li.innerText = col.name;
       
//     }
//  }


//finding universities using state names and country india
let url = "http://universities.hipolabs.com/search?name=india&country=india";

 

async function stateUni(){
    try{
        let resp = await axios.get(url);     
        return resp.data;



    } catch(err){
        return err;
    }
}

let btn = document.querySelector("#state");

btn.addEventListener("click",async ()=>{
   
   let universityArr = await stateUni();   
   findCollege(universityArr);
});

function findCollege(universityArr){
    let state = document.querySelector("input").value;
    
    let ol = document.querySelector("ol");
    ol.innerText = "";
    for(el of universityArr){
        let coll = el["state-province"];
        if(coll == null){
            
        }else if(coll.toLowerCase() == state.toLowerCase()){
            console.log(el.name);
            let li = document.createElement("li");
            li.innerText = el.name;
            ol.appendChild(li);
        }
        
    }
 }
