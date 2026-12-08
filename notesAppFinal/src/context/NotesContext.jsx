import { createContext, useState, useEffect } from "react";

// Lets components use this info
export const NotesContext = createContext();
export function NotesProvider({ children }) {

  // Creates state where notes are stored
  const [notes, setNotes] = useState(
    JSON.parse(localStorage.getItem("notes")) || []
  );
  // Saves notes to local storage
  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  // Adds new note to state and returns it
  function createNote(title = "Untitled Note", content = "") {
    // Creates an object for the new note
    const newNote = {
      id: Date.now(),
      title: title,
      content: content,
      updatedAt: new Date().toLocaleString()
    };
    // Adds new note to the array
    setNotes([...notes, newNote]);
    // Returns note
    return newNote;
  }

  // Updates note
  function updateNote(id, title, content) {
    // Finds the note
    const updatedNotes = notes.map((note) => {
      // Checks id to make sure it is the correct note
      if (note.id === id) {
        // If correct, updates info
        return {
          ...note,
          title: title,
          content: content,
          updatedAt: new Date().toLocaleString()
        };
      }
      // If not correct, returns note without changes
      return note;
    });

    // Saves updated note
    setNotes(updatedNotes);
  }

  // Deletes note
  function deleteNote(id) {
    // Looks for note with matching id
    const updatedNotes = notes.filter((note) => note.id !== id);
    // Updates notes after deleting
    setNotes(updatedNotes);
  }
  // Deletes all notes
function deleteAllNotes() {
  // Makes array empty
  setNotes([]);
}

// Shares info with other components
  return (
    <NotesContext.Provider
      value={{ notes, createNote, updateNote, deleteNote, deleteAllNotes }}
    >
      {children}
    </NotesContext.Provider>
  );
}
