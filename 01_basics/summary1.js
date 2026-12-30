// two types of data type => primitive or non-primitive

// diff on the basis of data ko rakhte kaise hai and access kaise karte hai


// primitive 
// call by value
// 7 categories : string, number, boolean, null, undefined, bigint, symbol

// variable type => dynamically type not statically type

//referencee type - non primitive
// call by reference
// arrays, objects, functions
// browser web events

const score = 100;
const scoreValue = 100.3;
const isLoggedIn = false;
const temp = null;
let userEmail;  //=> undefined
const id = Symbol('123');
const anotherId = Symbol('123');
console.log(id === anotherId); 

const bigNum = 55554024542048205n;




//Arrays
 const heros = ["superman", "spiderman"];


//objects
let myObj = {
    name: "Ayushi",
    age: 20
}


//functions => object function
const myFunc = function(){
    console.log("hello world");
}

console.log(typeof bigNum);
