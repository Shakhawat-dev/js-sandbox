const getRectangleArea = (length, width) => length * width;
const sayHello = () => console.log("Hello, World!");

console.log(getRectangleArea(5, 4)); // Output: 20
sayHello(); // Output: Hello, World!

const numbers = [1, 2, 3, 4, 5];
const double = numbers.map((number) => number * 2);

console.log(double); // Output: [2, 4, 6, 8, 10]

function regular() {
    console.log("This is a regular function.");
}

const arrow = () => {
    console.log("This is an arrow function.");
}

regular(); // Output: This is a regular function.
arrow(); // Output: This is an arrow function.

const person = {
    name: "Shakhawat",
    sayHelloRegular: function() {
        console.log('Regular function says: Hello, ' + this.name);
    },
    sayHelloArrow: () => console.log('Arrow function says: Hello, ' + this.name) // This will not work as expected because arrow functions do not have their own 'this'
}

person.sayHelloRegular(); // Output: Regular function says: Hello, Shakhawat
person.sayHelloArrow(); // Output: Arrow function says: Hello, Shakhawat