import { useContext, useState } from "react";
import { NavLink, useNavigate, Link } from "react-router";
import { NotesContext } from "../context/NotesContext";

// Creates NoteList
function NoteList() {
  // Lets NoteList show this info
  const { notes, createNote } = useContext(NotesContext);
  // Allows navigation to other pages
  const navigate = useNavigate();
  // State for search, loading, and error
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // What happens when New Note nutton is pressed
  function handleNewNote() {
    // Creates and saves new notes
    const newNote = createNote();
    // Takes user to new note
    navigate(`/notes/${newNote.id}`);
  }
  // Grabs a quote
  async function handleQuoteNote() {

    // Quote is loading
  setLoading(true);
  // Something went wrong when loading quote
  setError("");

  try {
    // API the quotes are grabbed from
    const response = await fetch(
      "https://dummyjson.com/quotes/random"
    );

    // Displays this if something goes wrong
    if (!response.ok) {
      throw new Error("Could not find quote");
    }

    // Turns quote into data the code can use
    const data = await response.json();
    // Creates note from the quote
    const newNote = createNote(data.author, data.quote);
    // Opens quote after being created
    navigate(`/notes/${newNote.id}`);

    // If something goes wrong, show this
  } catch (error) {
    setError("Error, please try again later");
  }

  // Quote is done loading
  setLoading(false);
}

// Search bar info
  const filteredNotes = notes.filter((note) =>
    // Note case sensitive
    note.title.toLowerCase().includes(search.toLowerCase()) ||
    note.content.toLowerCase().includes(search.toLowerCase())
  );

  // Shows notes, search bar, and buttons
  return (
    <div>
      {/* Header */}
      <h2 className="text-2xl font-bold mb-4">
        My Notes
      </h2>
      {/* Settings link */}
      <Link
  to="/settings"
  className="block text-gray-500 hover:text-blue-600 mb-4"
>
  Settings
</Link>

    {/* New note button */}
      <button
        onClick={handleNewNote}
        className="bg-blue-600 text-white px-4 py-2 rounded mb-4 w-full hover:bg-blue-700"
      >
        New Note
      </button>
      {/* Quote button */}
      <button
  onClick={handleQuoteNote}
  disabled={loading}
  className="bg-green-600 text-white px-4 py-2 rounded mb-4 w-full hover:bg-green-700 disabled:opacity-50"
>
  {/* Checks if it is loading or not */}
  {loading ? "Loading Quote, Please Wait..." : "Quote"}
</button>
{/* Error message */}
{error && (
  <p className="text-red-500 mb-3">
    {error}
  </p>
)}

    {/* Search bar */}
      <input
        type="text"
        placeholder="Search..."
        value={search}
        // Updates search whenever user types something new
        onChange={(event) => setSearch(event.target.value)}
        className="border border-gray-300 dark:border-gray-600 rounded p-2 w-full mb-4 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
      />

      {/* Checks if note exists */}
      {notes.length === 0 ? (
        // If there are not notes
        <p className="text-gray-500">
          No notes yet
        </p>
        // If no notes are found
      ) : filteredNotes.length === 0 ? (
        <p className="text-gray-500">
          No notes found
        </p>

      ) : (
        // Shows notes that match what is in the search
        filteredNotes.map((note) => (
          // Creates a link for each note
          <NavLink
            key={note.id}
            to={`/notes/${note.id}`}
            // Changes the note's color if it is selected
className={({ isActive }) =>
  `block p-3 mb-2 rounded ${
    isActive
      ? "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-100"
      : "hover:bg-gray-100 dark:hover:bg-gray-800"
  }`
}
          >
            {/* Note title */}
            <h3 className="font-semibold">
              {note.title}
            </h3>
            {/* Note content */}
            <p className="text-sm text-gray-500 truncate">
              {note.content || "No content yet"}
            </p>

          </NavLink>
        ))
      )}
    </div>
  );
}
// Lets other files use this info
export default NoteList;
