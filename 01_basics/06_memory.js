//stack memory (primitive) => copy
//heap memory (non-primitive)

let name1 = "Ayushi";
let name2 = name1;
name2 = "Khushi"
console.log(name1);
console.log(name2);

let user = {
    email : "user@google.com",
    upi : "chai@ybl"
}

let usertwo = user;
// usertwo.email = user.email;
usertwo.email = "wavy@ybl";

console.log(user.email);
console.log(usertwo.email);