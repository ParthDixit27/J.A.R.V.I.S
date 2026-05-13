// Arrow Function Example
const add = (a, b) => {
    return a + b;
};

console.log("Sum using arrow function: " + add(5, 3));


// Demonstrating Lexical 'this'
function Person(name) {

    this.name = name;

    // Arrow function inside setTimeout
    setTimeout(() => {

        console.log("Hello, my name is " + this.name);

    }, 1000);
}


// Creating object
let p1 = new Person("Ichha");