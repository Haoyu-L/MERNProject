import Note from '../models/Note.js';

export async function getAllNotes(_, res) {
    try {
        const notes = await Note.find().sort({ createdAt: -1 }); //newest notes first
        res.status(200).json(notes);
    } catch (error) {
        console.error("Error in getAllNotes controller:", error);
        res.status(500).json({ message: "Error fetching notes", error: error.message });
    }
    // res.status(200).json({ message: "Notes fetched successfully" });
}

export async function getNoteById(req, res) {
    try {
        const note = await Note.findById(req.params.id);
        if (!note) {
            return res.status(404).json({ message: "Note not found" });
        }
        res.status(200).json(note);
    } catch (error) {
        console.error("Error in getNoteById controller:", error);
        res.status(500).json({ message: "Error fetching note", error: error.message });
    }
}

export async function createNote(req, res) {
    // res.status(201).json({ message: "Note created successfully" });
    try {
        const { title, content } = req.body;
        // const newNote = new Note({ title: title, content: content });
        const newNote = await Note.create({ title, content });
        const savedNote = await newNote.save();
        res.status(201).json({message: "Note created successfully", note: savedNote});
    } catch (error) {
        console.error("Error in createNote controller:", error);
        res.status(500).json({ message: "Error creating note", error: error.message });
    }
}

export async function updateNote(req, res) {
    // res.status(200).json({ message: "Note updated successfully" });
    try {
        const { title, content } = req.body;
        const updatedNote = await Note.findByIdAndUpdate(req.params.id, { title, content }, { new: true });
        if (!updatedNote) {
            return res.status(404).json({ message: "Note not found" });
        }
        res.status(200).json({message: "Note updated successfully", note: updatedNote});
    } catch (error) {
        console.error("Error in updateNote controller:", error);
        res.status(500).json({ message: "Error updating note", error: error.message });
    }
}

export async function deleteNote(req, res) {
    // res.status(200).json({ message: "Note deleted successfully" });
    try {
        const deletedNote = await Note.findByIdAndDelete(req.params.id);
        if (!deletedNote) {
            return res.status(404).json({ message: "Note not found" });
        }
        res.status(200).json({message: "Note deleted successfully", note: deletedNote});
    } catch (error) {
        console.error("Error in deleteNote controller:", error);
        res.status(500).json({ message: "Error deleting note", error: error.message });
    }
}