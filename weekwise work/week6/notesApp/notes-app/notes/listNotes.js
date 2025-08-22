const { readNotes } = require("../utils/fileHandler");

function listNotes(asArray = false) {
  const notes = readNotes();
  if (asArray) return notes;

  if (notes.length === 0) {
    console.log("📭 No notes found.");
    return;
  }
  console.log("📒 Your Notes:");
  notes.forEach((note, index) => {
    console.log(`${index + 1}. ${note.title} - ${note.content}`);
  });
}

module.exports = listNotes;
