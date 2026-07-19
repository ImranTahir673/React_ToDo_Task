import React, { createContext, useState, useContext, useEffect } from 'react';

/**
 * ThemeContext — Context API demonstration
 * Provides a shared dark/light theme state across the entire application.
 * Uses createContext + useState + localStorage persistence.
 */
const ThemeContext = createContext();

/**
 * Custom hook to consume the ThemeContext.
 * Throws an error if used outside of ThemeProvider.
 */
export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}

/**
 * ThemeProvider wraps the app and provides theme state + toggle function
 * to all children via Context API.
 */
export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    try {
      const savedTheme = localStorage.getItem('taskflow-theme');
      return savedTheme || 'dark';
    } catch {
      return 'dark';
    }
  });

  // Apply theme to the document root element for CSS targeting
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('taskflow-theme', theme);
    } catch (error) {
      console.error('Failed to save theme to localStorage', error);
    }
  }, [theme]);

  // Toggle between dark and light themes
  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const value = {
    theme,
    toggleTheme,
    isDark: theme === 'dark',
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

export default ThemeContext;
