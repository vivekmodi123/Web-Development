// let arr1 = [1,2,3];
// arr1.sayHello = () =>{
//     console.log("hello,i am arr");
// };

// let arr2 = [10,20,30];
// arr2.sayHello = () =>{
//     console.log("hello,i am arr");
// };


//factory functions

// function PersonMaker(name,age){
//     const person = {
//         name : name,
//         age : age,
//         talk(){
//             console.log(`Hi! my name is ${this.name}`);
//         },
//     };
//     return person;
// }
// let p2 = PersonMaker("vayu",34);//has its copy of talk
// let p1 = PersonMaker("vivo",34);//has its copy of talk

//Constructors - doesn't return anything & start with capital

// function Person(name,age){
//         this.name = name ;
//         this.age = age ;
//         console.log(this);//if person is not called,this=window object else this=p1.prototype
// };

// Person.prototype.talk = function(){
//     console.log(`Hi! my name is ${this.name}`);
// };
// let p2 = new Person("vayu",34);//has its copy of talk
// let p1 = new Person("vivo",34);//has its copy of talk

//Classes

// class Person{
//     constructor(name,age){
//         this.name = name;
//         this.age = age;
//     }
//     talk(){
//         console.log(`Hi! my name is ${this.name}`);
//     }
// }
// let p1 = new Person("adam",26);
// let p2 = new Person("eve",25);

//Inheritance

//eg. 1
// class Person{
//     constructor(name,age){
//         this.name = name;
//         this.age = age;
//     }
//     talk(){
//         console.log(`Hi! I am ${this.name}`);
//     }
// };

// class Student extends Person{
//     constructor(name,age,marks){
//         super(name,age);//parent class constructor is being called
//         this.marks = marks;
//     }    
// };

// let stu1 = new Student("adam",23,80);
// let stu2 = new Student("ada",25,89);

// class Teacher extends Person{
//     constructor(name,age,subject){
//         super(name,age);//parent class constructor is being called
//         this.subject = subject;
//     }    
// };

// let teac1 = new Teacher("adamteacher",230,"hindi");
// let teac2 = new Teacher("adateacher",250,"english");

//eg. 2
class Mammal{//parent or base class
    constructor(name){
        this.name = name;
        this.type = "warm-blooded";

    }
    eat(){
        console.log("I am eating");
    }
};

class Dogs extends Mammal{//child class
    constructor(name){
        super(name);

    }
    bark(){
        console.log("bow-wow...bow-wow");
    }
    eat(){//overwrites the eat function of parent class
        console.log("dog is eating");
    }
};

class Cats extends Mammal{//child class
   constructor(name){
    super(name);
   } 
   meow(){
    console.log("mew...mew...");
   }
   eat(){//overwrites the eat function of parent class
        console.log("cat is eating");
    }
};

let dog1 = new Dogs("buzo");
let cat1 = new Cats("kitty");
