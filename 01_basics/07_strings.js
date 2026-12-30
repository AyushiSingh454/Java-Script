const name = "Ayuhsi";
const rollNum = 12;

console.log(name + rollNum);

// string interpolation

console.log(`hello my name is ${name} and my roll number is ${rollNum}`);

const gameName = new String('Ayushi-hc-com');
console.log(gameName[0]);
console.log(gameName.__proto__);


console.log(gameName.length);
console.log(gameName.toUpperCase());
console.log(gameName.charAt(3));
console.log(gameName.indexOf('A'));

const newString = gameName.substring(1,4);
console.log(newString);

const anString = gameName.slice(-2, );
console.log(anString);

const newStringOne = "   Ayushi   ";
console.log(newStringOne);
console.log(newStringOne.trim());

const url = "https://ayushi.com/ayushi%20singh";
console.log(url.replace('%20', '-'));

console.log(url.includes('ayushi'));

console.log(gameName.split('-'));
  