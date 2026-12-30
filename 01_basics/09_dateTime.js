// Dates

let myDate = new Date();
console.log(myDate);
console.log(myDate.toString());
console.log(myDate.toDateString());
console.log(myDate.toISOString());
console.log(myDate.toJSON());
console.log(myDate.toLocaleDateString());
console.log(myDate.toLocaleString());
console.log(typeof myDate);

let myCrtDate = new Date(2026, 8, 28);
let myCreateDate = new Date(2026, 8, 28, 5, 30);
let mycraDate = new Date("2026-09-28");
console.log(myCrtDate.toDateString());
console.log(myCreateDate.toLocaleString());
console.log(myCrtDate.toLocaleString());

let myTimeStamp = Date.now()
console.log((myTimeStamp));
console.log(mycraDate.getTime());
console.log(Math.floor(Date.now()/1000)); // mileseconds -> seconds

let newDate = new Date();
console.log(newDate);
console.log(newDate.getMonth() + 1);
console.log(newDate.getDay());

// `${newDate.getDay()} and the time`
console.log(newDate.toLocaleString('default', {
    weekday: "long"
}))