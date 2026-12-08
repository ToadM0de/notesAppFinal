import { useContext } from "react";
import { useParams, Link, useNavigate } from "react-router";
import { NotesContext } from "../context/NotesContext";

function NoteEditor() {

  // Grabs info from URL
  const { noteId } = useParams();
  // Grabs context
  const { notes, updateNote, deleteNote } = useContext(NotesContext);
  // Searches notes for the note that has the same id as the one in the URL
  const note = notes.find((note) => note.id === Number(noteId));
  // Sends users to different page without changing URL
  const navigate = useNavigate();

  // Checks if note exists
  if (!note) {
    return (
      // If note does not exist, show this div
      <div>
        <h1 className="text-2xl font-bold mb-3">
          Can Not Find Note
        </h1>

        <Link to="/" className="text-blue-600 underline">
          Back
        </Link>
      </div>
    );
  }

  // Saves title when user changes it
  function handleTitleChange(event) {
    updateNote(note.id, event.target.value, note.content);
  }
  // Saves content when user changes it
  function handleContentChange(event) {
    updateNote(note.id, note.title, event.target.value);
  }
  // Removes note and sends user to home page after deleting a note
  function handleDelete() {
    deleteNote(note.id);
    navigate("/");
  }

  return (
    <div className="flex flex-col h-full">

    {/* Title input */}
      <input
        type="text"
        value={note.title}
        onChange={handleTitleChange}
        placeholder="Title"
        className="text-3xl font-bold outline-none mb-4 bg-transparent text-gray-900 dark:text-white"
      />
    {/* Last updated date */}
      <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
        Updated: {note.updatedAt}
      </p>
    {/* Content input */}
      <textarea
        value={note.content}
        onChange={handleContentChange}
        placeholder="Note..."
        className="flex-1 min-h-64 resize-none outline-none text-lg bg-transparent text-gray-900 dark:text-white"
      />
      {/* Delete button */}
      <button
        onClick={handleDelete}
        className="bg-red-500 text-white px-4 py-2 rounded w-fit mt-4 hover:bg-red-600"
      >
        Delete
      </button>

    </div>
  );
}
// Lets other files grab this info
export default NoteEditor;
