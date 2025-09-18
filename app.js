// if (true) {
//   // Code to execute if condition is truet
// } else{}
// var day = "monday";

// switch (day) {
//   case "monday":
//     console.log("Monday");
//     break;
//   case "tuesday":
//     console.log("Tuesday");
//     break;

//   case "Thursday":
//     console.log("Thursday");
//     break;
//   default:
//     console.log("Not a valid day");
// }
// var name = "Noman";
// console.log(name);

// function app(){
// return "hello world"; // Save value fuction me 
// // terminator (is ke bad code nhi chalta)
// console.log("hello");
// }
// console.log(app());



// Simple Number Guessing Game

// let secret = 7; // hidden number
// let attempts = 5;

// for (let i = 1; i <= attempts; i++) {
//   let guess = parseInt(prompt(`Attempt ${i}: Guess the number (1-10)`));

//   if (guess === secret) {
//     console.log("🎉 Correct! You Win!");
//     alert("🎉 Correct! You Win!");
//     break; // loop end if correct guess
//   } else {
//     console.log("❌ Wrong guess, try again!");
//     alert("❌ Wrong guess, try again!");
//   }

//   if (i === attempts) {
//     console.log(`😢 You Lose! The number was ${secret}`);
//     alert(`😢 You Lose! The number was ${secret}`);
//   }
// }


// methods ()

// Rounding Numbers
var num = 4.1;
console.log(Math.round(num)); // normal
console.log(Math.floor(num)); // remove decimal
console.log(Math.ceil(num)); // round up

// generate random number
console.log(Number(Math.random().toFixed(3))); //  // 1 to 10

// string into number

var str = "123"
console.log(typeof Number(str));

var nums = 123
console.log(typeof String(nums));


// Date and Time

var date = new Date();
console.log(date.setFullYear(2025));


