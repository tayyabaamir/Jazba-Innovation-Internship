const notesList = document.getElementById("notesList");
const addBtn = document.getElementById("addBtn");
const noteForm = document.querySelector(".note-form");
// Available pastel color classes for note cards
const NOTE_COLORS = [
  "note-color-yellow",
  "note-color-pink",
  "note-color-orange",
  "note-color-blue",
];
let isEditing = false;
let currentEditTitle = "";

async function fetchNotes() {
  const res = await fetch("/notes");
  const notes = await res.json();
  renderNotes(notes);
}

function renderNotes(notes) {
  notesList.innerHTML = "";
  notes.forEach(note => {
    const noteCard = document.createElement("div");
    noteCard.className = "note-card";
    // Assign a random background color class
    const colorClass = NOTE_COLORS[Math.floor(Math.random() * NOTE_COLORS.length)];
    noteCard.classList.add(colorClass);

    noteCard.innerHTML = `
      <h3>${note.title}</h3>
      <p>${note.content}</p>
      <div class="note-actions">
        <button class="edit-btn">Edit</button>
        <button class="delete-btn">Delete</button>
      </div>
    `;

    noteCard.querySelector(".delete-btn").addEventListener("click", async (e) => {
      e.stopPropagation();
      if (confirm('Are you sure you want to delete this note?')) {
        await fetch(`/notes?title=${encodeURIComponent(note.title)}`, { method: "DELETE" });
        fetchNotes();
      }
    });

    noteCard.querySelector(".edit-btn").addEventListener("click", (e) => {
      e.stopPropagation();
      const titleInput = document.getElementById("noteTitle");
      const contentInput = document.getElementById("noteContent");
      
      titleInput.value = note.title;
      contentInput.value = note.content;
      
      isEditing = true;
      currentEditTitle = note.title;
      addBtn.textContent = 'Update Note';
      titleInput.focus();
    });

    notesList.appendChild(noteCard);
  });
}

const handleNoteSubmit = async () => {
  const title = document.getElementById("noteTitle").value.trim();
  const content = document.getElementById("noteContent").value.trim();

  if (!title || !content) return alert("Please fill both fields!");

  try {
    if (isEditing) {
      try {
        console.log('Updating note:', { oldTitle: currentEditTitle, newTitle: title, content });
        const response = await fetch(`/notes?oldTitle=${encodeURIComponent(currentEditTitle)}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ title, content })
        });
        
        let result;
        try {
          result = await response.json();
        } catch (e) {
          console.error('Failed to parse response as JSON:', e);
          const text = await response.text();
          throw new Error(`Server responded with status ${response.status}: ${text}`);
        }

        if (!response.ok) {
          console.error('Server error:', result);
          throw new Error(result.error || 'Failed to update note');
        }
        
        console.log('Update successful:', result);
        
        // Reset form and state
        document.getElementById("noteTitle").value = "";
        document.getElementById("noteContent").value = "";
        isEditing = false;
        currentEditTitle = "";
        addBtn.textContent = '+ Add Note';
      } catch (error) {
        console.error('Error updating note:', error);
        alert(`Error: ${error.message}`);
        return; // Stop further execution if there's an error
      }
    } else {
      // Add new note
      await fetch("/notes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, content })
      });
    }

    // Reset form
    document.getElementById("noteTitle").value = "";
    document.getElementById("noteContent").value = "";
    
    fetchNotes();
  } catch (error) {
    console.error('Error saving note:', error);
    alert('Failed to save note. Please try again.');
  }
};

addBtn.addEventListener("click", handleNoteSubmit);

// Handle form submission with Enter key
document.addEventListener('keypress', (e) => {
  if (e.key === 'Enter' && (e.target.id === 'noteTitle' || e.target.id === 'noteContent')) {
    handleNoteSubmit();
  }
});

// Initial load
fetchNotes();
