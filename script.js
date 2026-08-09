const notesCount = document.getElementById("notesCount");
const noteTitle = document.getElementById("noteTitle");
const noteText = document.getElementById("noteText");
const addNoteBtn = document.getElementById("addNoteBtn");
const notesContainer = document.getElementById("notesContainer");

let notes = JSON.parse(localStorage.getItem("studentNotes")) || [];

function displayNotes() {
    notesContainer.innerHTML = "";

    notes.forEach(function(note, index) {

        const noteCard = document.createElement("div");
        noteCard.classList.add("note");

        noteCard.innerHTML = `
    <h2>${note.title}</h2>
    <p>${note.text}</p>

    <button class="edit-btn" onclick="editNote(${index})">
        Edit
    </button>

    <button class="delete-btn" onclick="deleteNote(${index})">
        Delete
    </button>
   <button class="important-btn" onclick="toggleImportant(${index})">
    ⭐ Important
</button> 
`;

        notesContainer.appendChild(noteCard);
    });
}
notesCount.textContent = `📚 Total Notes: ${notes.length}`;

addNoteBtn.addEventListener("click", function() {

    const title = noteTitle.value.trim();
    const text = noteText.value.trim();

    if (title === "" || text === "") {
        alert("Please enter title and note!");
        return;
    }

    const newNote = {
        title: title,
        text: text
    };

    notes.push(newNote);

    localStorage.setItem("studentNotes", JSON.stringify(notes));

    noteTitle.value = "";
    noteText.value = "";

    displayNotes();
});

function deleteNote(index) {

    notes.splice(index, 1);

    localStorage.setItem("studentNotes", JSON.stringify(notes));

    displayNotes();
}

displayNotes();
function editNote(index) {

    const newTitle = prompt("Enter new title:", notes[index].title);

    const newText = prompt("Enter new note:", notes[index].text);

    if (newTitle === null || newText === null) {
        return;
    }

    notes[index].title = newTitle;
    notes[index].text = newText;

    displayNotes();
}
function toggleImportant(index) {

    notes[index].important = !notes[index].important;

    displayNotes();
}
const clearNotesBtn = document.getElementById("clearNotesBtn");

clearNotesBtn.addEventListener("click", function() {

    if (notes.length === 0) {
        alert("There are no notes to clear!");
        return;
    }

    const confirmClear = confirm("Are you sure you want to delete all notes?");

    if (confirmClear) {
        notes = [];
        displayNotes();
    }
});
const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeBtn.textContent = "☀️ Light Mode";
    } else {
        themeBtn.textContent = "🌙 Dark Mode";
    }

});