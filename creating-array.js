//Task 1: Initialize the Array

let helloArray = Array(7);  //created empty array
helloArray.fill("Hello");   // array to be filled with 7 hello's
console.log("Task 1:", helloArray);

//Task 2: Update the Array

helloArray.fill("Hi", 1, 2);           // changes index 1 (second element) to "Hi"
helloArray.fill(143, 3, 4);            // changes index 3 (fourth element) to 143
console.log("Task 2:", helloArray);    // updated array

//Task 3: Populate the Array with a for Loop

let newArray3 = Array(5);                           // setting the length of the array 
for (let i = 0; i < newArray3.length; i++) {        //creating a for loop
  newArray3[i] = i * 10;}                          // defining what I want looped
console.log("Task 3:", newArray3); 