import { Outlet } from "react-router";
import NoteList from "./NoteList";

// Structure for my index.html
function Layout() {
  return (
    <div className="flex flex-col sm:flex-row min-h-screen bg-white text-gray-900 dark:bg-gray-900 dark:text-white">
    
    {/* Sidebar */}
      <aside className="w-full sm:w-1/3 border-r border-gray-200 dark:border-gray-700 p-4">
      {/* Shows list of notes */}
        <NoteList />
      </aside>

    {/* Middle area */}
      <main className="flex-1 p-6">
        {/* Shows what page is selected */}
        <Outlet />
      </main>

    </div>
  );
}

export default Layout;