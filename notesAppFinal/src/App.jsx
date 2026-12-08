import { Routes, Route } from "react-router";
import Layout from "./components/Layout";
import NoteEditor from "./components/NoteEditor";
import HomePage from "./pages/HomePage";
import SettingsPage from "./pages/SettingsPage";
import NotFoundPage from "./pages/NotFoundPage";

// App compoment
function App() {
  return (
    // Routes for pages
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="notes/:noteId" element={<NoteEditor />} />
        <Route path="settings" element={<SettingsPage />} />
      </Route>
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default App;
