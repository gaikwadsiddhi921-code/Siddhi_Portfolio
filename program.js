
// 1. Find Largest of Three Numbers

let a = 10;
let b = 25;
let c = 15;

if (a >= b && a >= c) {
    console.log("Largest number is: " + a);
}
else if (b >= a && b >= c) {
    console.log("Largest number is: " + b);
}
else {
    console.log("Largest number is: " + c);
}


// 2. Multiplication Table

let num = 5;

console.log("Multiplication Table of " + num);

for (let i = 1; i <= 10; i++) {
    console.log(num + " x " + i + " = " + (num * i));
}


// 3. Check Prime Number Using Function

function checkPrime(n) {

    if (n <= 1) {
        return false;
    }

    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) {
            return false;
        }
    }

    return true;
}

let number = 7;

if (checkPrime(number)) {
    console.log(number + " is a Prime Number");
}
else {
    console.log(number + " is not a Prime Number");
}


// 4. Map() and Filter() Methods

let numbers = [1, 2, 3, 4, 5, 6];

let squares = numbers.map(n => n * n);

let evenNumbers = numbers.filter(n => n % 2 === 0);

console.log("Original Array:", numbers);
console.log("Squares:", squares);
console.log("Even Numbers:", evenNumbers);
