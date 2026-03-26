import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const useTheme = () => useContext(ThemeContext);

const themes = ['default', 'alternate', 'purple', 'green', 'black', 'rose', 'cyan'];

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('app-theme') || 'default';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('app-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => {
      const currentIndex = themes.indexOf(prev);
      const nextIndex = (currentIndex + 1) % themes.length;
      return themes[nextIndex];
    });
  };

  const setSpecificTheme = (newTheme) => {
    setTheme(newTheme);
  };

  const [showMagicRings, setShowMagicRings] = useState(true);

  const toggleMagicRings = () => {
    setShowMagicRings(prev => !prev);
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setSpecificTheme, showMagicRings, toggleMagicRings }}>
      {children}
    </ThemeContext.Provider>
  );
};
