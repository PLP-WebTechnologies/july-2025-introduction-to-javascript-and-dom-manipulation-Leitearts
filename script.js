// Part 1: Variable Declarations and Conditionals

// Declare variables
let userName = "Kelvin";    // User name
let userAge = 25;           // User age
let isStudent = true;       // Whether the user is a student

// Use a conditional to check the age and update the message accordingly
if (userAge >= 18) {
    document.getElementById("message").innerText = `${userName}, you are an Analyst!`;
} else {
    document.getElementById("message").innerText = `${userName}, you are a minor.`;
}


// Part 2: Custom Functions

// Function 1: Greet the user
function greetUser(name) {
    return `Hello, ${name}! Welcome to JavaScript Fundamentals.`;
}

// Function 2: Simple Total Calculation (e.g., calculating total cost of items)
function calculateTotal(price, quantity) {
    return price * quantity;
}

// Attach greetUser function to the button click event
document.getElementById("greetButton").addEventListener("click", function() {
    alert(greetUser(userName)); // Alerts the greeting when the button is clicked
});


// Part 3: Loops (For, While, and forEach)

// Loop Example 1: For loop to count from 1 to 5 and display it in HTML
document.getElementById("startCount").addEventListener("click", function() {
    let result = "";
    for (let i = 1; i <= 5; i++) {
        result += `Count: ${i}<br>`;  // Adds each count to the result string
    }
    document.getElementById("countResult").innerHTML = result;  // Updates the HTML
});

// Loop Example 2: forEach loop to iterate over an array of fruits and log each fruit
let fruits = ["Apple", "Banana", "Orange"];
fruits.forEach(function(fruit) {
    console.log(fruit);  // Outputs each fruit in the array
});


// Part 4: DOM Manipulation

// 1. Toggle visibility of dynamic content when the button is clicked
document.getElementById("toggleContent").addEventListener("click", function() {
    let content = document.getElementById("dynamicContent");
    if (content.style.display === "none") {
        content.style.display = "block";  // Show the content
    } else {
        content.style.display = "none";  // Hide the content
    }
});

// 2. Dynamically create and add a new element to the DOM (A new div with text)
function addNewElement() {
    let newDiv = document.createElement("div"); // Create a new div
    let newText = document.createTextNode("This is a dynamically created element.");
    newDiv.appendChild(newText);  // Add the text to the div
    document.body.appendChild(newDiv);  // Add the div to the body of the document
}

addNewElement();  // Call the function to add the new element

// 3. Change the text of a button using DOM manipulation
document.getElementById("greetButton").innerText = "Click to Greet!";  // Modify button text
