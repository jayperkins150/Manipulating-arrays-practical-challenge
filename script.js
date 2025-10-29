// Manipulating arrays practical challenge


// Array to store list of items
let array = [];

// Function to display array elements
function displayArray() {
    const arrayContainer = document.getElementById("arrayElements").value;
    arrayContainer.innerHTML = ""; // Clear previous content

    array.forEach((element, index) {
        const elementDiv = document.createElement("div"); 
        // Create an element with a div tag
        elementDiv.textContent = "Element ${index + 1}: ${element}";
        arrayContainer.appendChild(elementDiv);
    });
}

// Function to add element to the end of the array
function addElement() {
    const elementInput = document.getElementById("elementInput").value.trim();
    // Remove any empty space or return from before and after the element input
    if elementInput !== "" { // If there is something in the element input field
        array.push(elementInput); // Add the new input to the end of the array
        displayArray(); // Display the updated array
    } else {
        alert("Please enter a valid element");
        // Alert message if no valid element is input
    }
}

// Function to remove an element from the beginning or end of the array
function removeElement(type) {
    if (array.length === 0) {
        alert ("The array is empty");
        return;
    }

    switch (type) {
        case "first":
            array.shift(); // Remove the first element in the array
            break;

        case "last":
            array.pop(); // Remove the last element in the array
            break;

        default:
            alert("Invalid operation");
    }

    displayArray(); // Display the array

}



// Examples of Javascript code for reference


// An anonymous function with if, else if and else conditional statements
var anonymousFunction = function() {
    let number1 = 5;
    const number2 = 6;
    if (number1 < number2) {
        console.log(number1 + " is less than " + number2);
    } else if (number1 > number2){
        console.log(number1 + " is not less than " + number2);
    } else {
        console.log(number1 + " is of equal value to " + number2);
    }
}

// Calling the above function
anonymousFunction();

// A named function with an if conditional statement
function customFunction(boolean1, boolean2) {
    boolean1 = true;
    boolean2 = false;
    if (boolean1 != boolean2) {
        console.log(boolean1 + " is not the same value as " + boolean2);
    }
}

// Calling the above function
customFunction();

// A switch conditional statement
let number3 = "Seven";

switch (number3) {
    case "Eight":
        console.log("This is a match");
        break;

    case "Nine":
        console.log("This is a match");
        break;

    default:
        console.log("None of these cases are the same as " + number3);
}

// A numerical array
let numbers = [1, 2, 3, 4, 5];

// A loop through a string array
const shapes = [
    "Circle",
    "Triangle",
    "Square",
    "Pentagon",
    "Hexagon",
];

// Initialise shapeText without placing a character
let shapeText = "";

// Loop to print all items in the string array on separate lines
for (let i=0; i < shapes.length; i++) {
    shapeText = shapeText + shapes[i] + "<br>";
}

document.getElementById("shapes-list").innerHTML = shapeText;

// 5 decimal numbers to find the mean average of
const numList = [5.65, 7.81, 9.02, 3.35, 4.37];

// Function to calculate the mean of the array
function calculateMean(numList) {
    var sum = 0;
    for (var i=0; i < numList.length; i++) {
        sum += numList[i];
    }
    return sum / numList.length;
}

// Calculate the mean
var mean = calculateMean(numList);
var roundedMean = Math.round(mean * 100) / 100;
var resultMessage = "The mean is " + roundedMean;
console.log(resultMessage);