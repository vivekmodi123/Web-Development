// const student = {
//     name: "karan",
//     age: 19,
//     marks: 94.4,
//     city: "Delhi"
// };

// const item = {
//     price: 100.99,
//     discount: 50,
//     colors:["pink","red"]

// };

// const post ={
//     username : "@VivekModi",
//     content : "qufnjsnfkjna.gih a.ngihghbijwlkfj.ljejgj",
//     likes: 68,
//     reposts : 67,
//     tags : ["@ubgwa,bv","@gvFGFUFLHUhguIHhshlizbh","@b<MSvajbvkahihaih"]
// };

// const obj = {
//     1: "a",
//     2: "b",
//     true: "c",
//     null: "d",
//     undefined: "e",
//     $ : "df"

// };

// const student = {
//     name: "Vivek",
//     age: 19,
//     marks: 94.9,
//     city: "Delhi"
// } ;

const classInfo = {
  aman: {
    grade: "A+",
    city: "Delhi",
  },

  shradha: {
    grade: "A",
    city: "Mumbai",
  },

  karan: {
    grade: "O",
    city: "Pune",
  },
};

// const classInfo = [
//     {
//         name: "aman",
//         grade: "A+",
//         city: "Delhi"
//     },

//     {
//         name: "shradha",
//         grade: "A",
//         city: "Mumbai"
//     },

//     {
//         name: "karan",
//         grade: "O",
//         city: "Pune"
//     }
// ];

// const max = prompt("enter the maximum number for range: ");
// const random = Math.floor(Math.random() * max) + 1;
// let guess = prompt("guess the number:");

// while(true){

//     if(guess == random){
//         console.log("Right! You won. Random number was",random);
//         break;
//     }
//     else if(guess == "quit"){
//         break;
//     }
//     else if(guess < random){
//         guess = prompt(`Previous Guess = ${guess}.
//             Wrong! You are close. Go upwards:`);

//     }
//     else{
//         guess = prompt(`Previous Guess = ${guess}.
//             Wrong! You are close. Go downwards:`);

//     }
// }

const random = Math.floor(Math.random() * 6) + 1;
console.log(random);
const car = {
  name: "tata avinya",
  model: "rex75",
  color: "red",
};
console.log(car["name"]);

const Person = {
  name: "Karan",
  age: 19,
  city: "Mumbai",
};
Person.city = "New York";
Person["country"] = "United States";
console.log(Person);
