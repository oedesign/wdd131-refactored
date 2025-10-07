//  Get current year
const year = new Date().getFullYear();

// Insert into span
document.getElementById("currentyear").textContent = year;

// Get the last modified date of the document
let lastmodification = document.lastModified

// Display it inside the paragraph
document.getElementById("lastModified").textContent = 
"This page was last modified on: " + lastmodification;

// Styling the lastModified element
document.getElementById("lastModified").style.color = "yellow";


const variableName = document.lastModified; // Get the last modified date of the document
// console.log('This page was last modified on: ' + variableName); // Print the last modified date to the console
document.getElementById('').textContent = 'Last Modified: ' + variableName; // Optionally set the text of an element with id 'last-modified'