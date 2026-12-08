import { useContext } from "react";
import { NotesContext } from "../context/NotesContext";
import { ThemeContext } from "../context/ThemeContext";

// Creates settingspage
function SettingsPage() {

  // Lets settingspage use theme and notes context
  const { theme, changeTheme } = useContext(ThemeContext);
  // Lets settingspage use delete all function
  const { deleteAllNotes } = useContext(NotesContext);

  // Delete all confirmation
  function handleDeleteAll() {
    // Creates popup double checking if user wants to delete all notes
    const confirmDelete = window.confirm(
      "Delete all notes?"
    );
    // Deletes all notes if user confirms
    if (confirmDelete) {
      deleteAllNotes();
    }
  }

  return (
    <div>
      {/* Heading */}
      <h1 className="text-3xl font-bold mb-6">
        Settings
      </h1>

    {/* Theme section */}
      <div className="text-gray-900 dark:text-white">
        {/* Theme heading */}
        <h2 className="text-xl font-semibold mb-3">
          Theme
        </h2>
      {/* Theme subheading */}
        <p className="mb-3">
          Pick a theme:
        </p>

        {/* Dropdown for themes */}
        <select
          value={theme}
          // Change theme when an option is picked
          onChange={(event) => changeTheme(event.target.value)}
          className="border border-gray-300 dark:border-gray-600 rounded p-2 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
        >
          {/* Dropdown options */}
          <option value="light">Light Mode</option>
          <option value="dark">Dark Mode</option>
        </select>
      </div>

      <div>
        {/* Heading for managing notes */}
        <h2 className="text-xl font-semibold mb-3">
          Manage Notes
        </h2>
        {/* Delete all button */}
        <button
          onClick={handleDeleteAll}
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
        >
          Delete All Notes
        </button>
      </div>
    </div>
  );
}
// Exports settingspage
export default SettingsPage;
