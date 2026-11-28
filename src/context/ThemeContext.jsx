/* eslint-disable react/only-export-components */
import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext(null);

export const ThemeProvider = ({ children }) => {
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('qr_theme_mode');
    return saved === 'dark'; // Default is light (saved === null → false)
  });

  useEffect(() => {
    const root = document.documentElement;
    const themeColorMeta = document.getElementById('dynamic-theme-color');
    if (isDark) {
      root.setAttribute('data-theme', 'dark');
      root.style.colorScheme = 'dark';
      localStorage.setItem('qr_theme_mode', 'dark');
      if (themeColorMeta) themeColorMeta.setAttribute('content', '#0a0e1a');
    } else {
      root.removeAttribute('data-theme');
      root.style.colorScheme = 'light';
      localStorage.setItem('qr_theme_mode', 'light');
      if (themeColorMeta) themeColorMeta.setAttribute('content', '#f8fafc');
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark(prev => !prev);

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
