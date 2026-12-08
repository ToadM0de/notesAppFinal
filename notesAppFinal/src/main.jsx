import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router";
import App from "./App";
import "./style.css";
import { NotesProvider } from "./context/NotesContext";
import { ThemeProvider } from "./context/ThemeContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <NotesProvider>
        <ThemeProvider>
          <App />
        </ThemeProvider>
      </NotesProvider>
    </BrowserRouter>
  </React.StrictMode>
);
