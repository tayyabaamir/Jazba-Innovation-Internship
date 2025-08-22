const { readNotes, writeNotes } = require("../utils/fileHandler");

function deleteNote(title) {
  let notes = readNotes();
  const filteredNotes = notes.filter(note => note.title !== title);

  if (notes.length === filteredNotes.length) {
    console.log("⚠️ Note not found!");
  } else {
    writeNotes(filteredNotes);
    console.log("🗑️ Note deleted successfully!");
  }
}

module.exports = deleteNote;
