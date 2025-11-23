import React, { createContext, useState, useEffect } from "react";


 // Create the context object.  It will hold the current theme and a function to toggle it.

export const ThemeContext = createContext();

/*
  ThemeProvider component wraps app and provides theme state + toggler.
  It also persists theme to localStorage and updates the document's data-theme attribute
  so CSS can react to the current theme.
*/
export function ThemeProvider({ children }) {
  // Try to read the saved theme from localStorage, otherwise default to "light"
  const [theme, setTheme] = useState(() => {
    try {
      const stored = localStorage.getItem("theme");
      return stored ? stored : "light";
    } catch (err) {
      console.error("Failed to read theme from localStorage:", err);
      return "light";
    }
  });

  // When theme changes, persist it and update the HTML attribute used by CSS
  useEffect(() => {
    try {
      localStorage.setItem("theme", theme);
    } catch (err) {
      console.error("Failed to save theme to localStorage:", err);
    }

    // Set a data attribute on the root element (<html>) so CSS can scope styles:
    // <html data-theme="dark"> ... </html>

    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  // Function to toggle theme between "light" and "dark"
  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  // The value provided : current theme and a toggle function
  const value = { theme, toggleTheme };

  return (
    // Provide the context to children components
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}
