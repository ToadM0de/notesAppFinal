import { createContext, useState, useEffect } from "react";

// Lets components use this info
export const ThemeContext = createContext();
export function ThemeProvider({ children }) {

  // Saves current theme. If no theme is saved, default to light mode
  const [theme, setTheme] = useState(
    localStorage.getItem("theme") || "light"
  );

  // Updates and saves theme
  useEffect(() => {
    // Saves theme
    localStorage.setItem("theme", theme);
    // Removes previous theme
    document.documentElement.classList.remove("light", "dark");
    // Updates theme
    document.documentElement.classList.add(theme);
// Looks for changes
  }, [theme]);

  // Lets other components change theme
  function changeTheme(newTheme) {
    setTheme(newTheme);
  }

  // Shares theme with other components
  return (
    <ThemeContext.Provider value={{ theme, changeTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
