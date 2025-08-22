const { readNotes, writeNotes } = require("../utils/fileHandler");

function addNote(title, content) {
  const notes = readNotes();
  notes.push({ title, content });
  writeNotes(notes);
  console.log("Note added successfully!");
}

module.exports = addNote;
