// let numbers = [1, 2, 3, 4, 5,6];
// let evenNumbers = numbers.filter(num => num % 2 === 0);
// console.log(evenNumbers);

// let students = [
//     { name: "Mohak", marks: 85 },
//     { name: "Satyarth", marks: 92 },
//     { name: "Anshul", marks: 78 }
//    ];

//    let topStudent = students.filter(student => student.marks > 70);
//     console.log(topStudent);

// setTimeout(function() {
//     console.log("Hello after 3 seconds");
// }, 3000);

// setTimeout(() => {
//     console.log("Welcome Parth");
// }, 2000);

// let timer = setTimeout(() => {
//     console.log("This will not run");
// }, 5000);

// clearTimeout(timer);


// let numbers = [1, 2, 3, 4];
// let sum = numbers.reduce(function(total, num) {
//     return total + num;
// }, 0);
// console.log(sum);

// let fruits = ["apple", "banana", "orange","apple", "banana"];  
// let count = fruits.reduce(function(acc, fruit) {
//     acc[fruit]=(acc[fruit] || 0) + 1;
//     return acc;
// }, {});
// console.log(count);

// let numbers = [10,5,25,8];
// let max = numbers.reduce(function(a, b) {
//     return a>b ? a : b;
// });
// console.log(max);

// let numbera = [10,20,30];
// numbera.forEach(function(num) {
//     console.log(num);
// });

// let fruits = ["apple", "banana", "orange"];
// fruits.forEach(function(fruit,index){
//     console.log(index + ":" + fruit);
// })

// let numbers = [10,15,25,5];
// let result = numbers.some(function(num) {    
//     return num > 20;
// });
// console.log(result);

// let marks = [55,60,35,70];
// let hasFailed = marks.some(function(mark) {
//     return mark < 40;
// });
// console.log(hasFailed);

// let numbers = [10,20,30,40];
// let result = numbers.every(num => num > 0);
// console.log(result);

// let numbers = [10,-5,30];
// let result = numbers.every(num => num > 0);
// console.log(result);

// let students =[
//     { name: "Ruhani", marks: 85 },
//     { name: "Aashi", marks: 92 },
//     { name: "Ichha", marks: 78 }
//    ];
// let allPassed = students.every(student => student.marks > 40);
// console.log(allPassed);

// let numbers = [1,3,5,8,10];
// let result = numbers.find(num => num%2 === 0);
// console.log(result);

// let numbers = [1,3,5];
// let result = numbers.find(num => num%2 === 0);
// console.log(result);

// let numbers = [1,3,5,8,10];
// let result = numbers.findIndex(num => num%2 === 0);
// console.log(result);

// let numbers = [1,3,5];
// let result = numbers.find(num => num%2 === 0);
// console.log(result);

// let student = {
//     name: "Parth",
//     age: 20,
// };
// console.log(student["name"]);
// let key = "age";
// console.log(student[key]);

// let person = {
//     "full name": "Parth Dixit",
// };
// console.log(person["full name"]);
// student["marks"]=90;
// student["age"]=21;
// console.log(student.marks);
// console.log(student.age);

// let student = {};
// let prop = "age";
// student[prop] = 22;
// console.log(student);

// let KeyName="marks";
// let student = {
//     name: "Parth",
//     [KeyName]: 90
// };
// console.log(student);


// let students = [
//     { name: "Ruhani", marks: 95 },
//     { name: "Parth", marks: 85 },
//     { name: "Ichha", marks: 90 }
//    ];
//    console.log(students[0].name);
//    students[1].marks = 88;
//    students[2].grade="A";
//    delete students[0].marks;
//    console.log(students);

// let numbers = [10,20,30];
// let [a,b,c] = numbers;
// console.log(a); 
// console.log(b);
// console.log(c);
// let [x,,z] = [1,2,3];
// console.log(x);
// console.log(z);
// let numbers = [10,20,30];
// let {[0]:x,[1]:y}=numbers;
// console.log(x);
// console.log(y);
// let firstName = "Parth";
// let lastName = "Dixit";
// [firstName, lastName] = [lastName, firstName];
// console.log(firstName);
// console.log(lastName);
// let person = {name : "Parth", age: 18, city: "London"};
// let { name, age } = person;
// console.log(name);
// console.log(age);
// let student = {
//     name: "Parth",
//     marks: 90
// };
// let { name: studentName, marks: score } = student;
// console.log(studentName);
// console.log(score);t
// const marks={
//     section1: {alpha: 15, beta: 16},
//     section2: {alpha: -31, beta: 19}
// };
// const {section1:{alpha:alpha1, beta: beta1}} = marks;
// console.log(alpha1, beta1);
// let student = {
//     name: "Ritik",
//     addresss: {
//         city: "Delhi",
//         pincode:110001
//     }
// };
// let { addresss:  { city, pincode } } = student;
// console.log(city);
// console.log(pincode);
//  let student = {
//     name: "Parth",
//     marks: 90,
//     age: 18
//  };

//  let { name, ...rest } = student;
//  console.log(name);
//  console.log(rest);
// let obj = { name: "Parth", age: 18};
// let jsonString = JSON.stringify(obj);
// console.log(jsonString);

// let jsonData='{"name":"Parth","age":18}';   
// let obj = JSON.parse(jsonData);
// console.log(obj.name);
// console.log(obj.age);

// let arr=[10,25,30];
// let result=arr.findIndex(x=>x>20);
// console.log(result);

// let arr=[10,25,30];
// let result=arr.findLast(x=>x>20);
// console.log(result);

// let arr=[10,25,30];
// let result=arr.findLastIndex(x=>x>50);
// console.log(result);

// let arr = ["banana","apple","grape"];
// arr.sort();
// console.log(arr);

// let arr=["Ruhani","Parth","Aashi"];
// arr.reverse();
// console.log(arr);

// let students = [
//     { name: "Ruhani", marks: 95 },
//     { name: "Parth", marks: 85 },
//     { name: "Ichha", marks: 90 }
//    ];
// students.sort((a,b) => a.name.localeCompare(b.name));
// console.log(students);

// let arr=[10,2,5,1];
// arr.sort((a,b) => a-b);
// console.log(arr);
//arr.sort((a,b) => b-a);
// console.log(arr);

// let arr=[1,2,3,4];
// arr.sort(()=> Math.random() - 0.5);
// console.log(arr);

// console.log(Math.min(10,20,5));
// let arr=[10,20,5];
// console.log(Math.min(...arr));

// console.log(Math.max(10,20,5));
// let arr=[10,20,5];
// console.log(Math.max(...arr));

// function myMin(arr){
//     let min=arr[0];
//     for(let i=1;i<arr.length;i++){
//         if(arr[i]<min){
//             min=arr[i];
//         }
//     }
//     return min;
// }

// console.log(myMin([10,20,5]));

// let arr = [1,2,3];
// let result = arr.flatMap(x =>[x, x * 2]);
// console.log(result);

// let arr = [10,25,30];
// let result = arr.filter(x => x > 20);
// console.log(result);

// let arr=["A","B","C"];
// let result=arr.reduceRight((acc, x) => acc + x);
// console.log(result);

// let arr = [10,20,30];
// console.log(arr.some(x => x > 25));

// let str = "ABC";
// let arr = Array.from(str);
// console.log(arr);

// let arr = ["A","B","C"];
// for(let key of arr.keys()){
//     console.log(key);

// let arr = ["A","B"];
// for (let [i, val] of arr.entries()){
//     console.log(i, val);
// }

// let arr=[1,2,3];
// let new Arr=arr.with(1,99);
// console.log(newArr);

// function useSelectors(){
//     let box = document.getElementById("box");
//     box.style.border = "2px solid red";

//     let firstPara= document.querySelector(".text");
//     firstPara.style.color = "blue";

//     let allParas = document.querySelectorAll(".text");
//     allParas.forEach(function(p){
//         p.style.backgroundColor = "yellow";
//     });
/* <button id="btn">Click Me</button>
    <script>
        document.getElementById("btn").addEventListener("click", function(){
            alert("Button Clicked!");
        });
    </script> */

// let name = prompt("Enter your name:");
// let isSure = confirm("Is your name " + name + "?");
// if (isSure) {
//     alert("Welcome, " + name + "!");
// } else {
//     alert("Please try again.");
// }

// Q1) let arr=[1,2,3];
// arr.unshift(0);
// arr.shift();
// console.log(arr);

// Q2) let arr=[1,2,3,4];
// let res = arr.slice(1,3);
// arr.splice(1,2);
// console.log(res);
// console.log(arr);

// let x =1,y=2;
// [x,y] = [y,x];
// console.log(x);
// console.log(y);

// let obj = {a:1};
// let str = JSON.stringify(obj);
// console.log(typeof str);

// let str = '{"a":5}';
// let obj = JSON.parse(str);
// console.log(obj.a);

// let el = document.createElement("p");
// el.innerText = "Hello, World!";
// document.body.appendChild(el);


// const obj = {a:1};
// const copy  = obj;
// copy.a = 5;
// console.log(obj.a); // Output: 5

