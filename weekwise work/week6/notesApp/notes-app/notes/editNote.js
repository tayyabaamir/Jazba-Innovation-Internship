const fs = require('fs').promises;
const path = require('path');

const notesFilePath = path.join(__dirname, '../notes.json');

const editNote = async (req, res) => {
    try {
        const { oldTitle } = req.query;
        const { title: newTitle, content } = req.body;

        if (!oldTitle || !newTitle || !content) {
            return res.status(400).json({ error: 'Title and content are required' });
        }

        // Read existing notes
        let notes = [];
        try {
            const data = await fs.readFile(notesFilePath, 'utf8');
            notes = JSON.parse(data);
        } catch (err) {
            if (err.code !== 'ENOENT') throw err;
        }

        // Find and update the note
        const noteIndex = notes.findIndex(note => note.title === oldTitle);
        if (noteIndex === -1) {
            return res.status(404).json({ error: 'Note not found' });
        }

        // Check if new title already exists (if title is being changed)
        if (oldTitle !== newTitle && notes.some(note => note.title === newTitle)) {
            return res.status(400).json({ error: 'A note with this title already exists' });
        }

        // Update the note
        notes[noteIndex] = { title: newTitle, content };

        // Save back to file
        await fs.writeFile(notesFilePath, JSON.stringify(notes, null, 2));
        
        res.json({ message: 'Note updated successfully' });
    } catch (error) {
        console.error('Error editing note:', error);
        res.status(500).json({ error: 'Failed to edit note' });
    }
};

module.exports = editNote;
