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