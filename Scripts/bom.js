// Selects the input element with the id 'favchap' from the DOM.

/**
 * @type {HTMLInputElement}
 * Reference to the input field where users can enter their favorite chapter.
 */
const input = document.querySelector('#favchap'); 
const addBtn = document.querySelector('#addBtn'); 
const list = document.querySelector('#list'); 


addBtn.addEventListener('click', function() {
    // code to be executed when the event is triggered
    const chapter = input.value.trim(); // Get the value entered in the input field

    if (chapter === '') {
        // code to be executed if condition is true
        alert('Please enter a book and chapter!');
        input.focus();
        return;
    }

    const li = document.createElement('li'); // Create a new list item element
    const deleteBtn = document.createElement('button'); // Create a delete button

    list.textContent = chapter; // Set the text of the list item to the entered chapter
    deleteBtn.textContent = '❌'; // Set the text of the delete button
    deleteBtn.className = 'delete'; // Assign a class name to the delete button

    li.appendChild(deleteBtn); // Append the delete button to the list item
    li.appendChild(li); // Append the list item to the unordered list

    input.value = ''; // Clear the input field
    input.focus(); // Set focus back to the input field

    deleteBtn.addEventListener('click', function() {
        list.removeChild(li); // Remove the list item when the delete button is clicked
    });

});


