const fs = require("fs");
const path = require("path");
require("dotenv").config();

const filePath = path.join(__dirname, '..', 'notes.json');

// Read notes from file
function readNotes() {
  if (!fs.existsSync(filePath)) {
    return [];
  }
  const data = fs.readFileSync(filePath, "utf-8");
  return data ? JSON.parse(data) : [];
}

// Write notes to file
function writeNotes(notes) {
  fs.writeFileSync(filePath, JSON.stringify(notes, null, 2));
}

module.exports = { readNotes, writeNotes };
