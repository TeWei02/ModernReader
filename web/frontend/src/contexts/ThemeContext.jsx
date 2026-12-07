import { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const themes = {
  // 色彩一律對應 Modern Tech 設計語言規格書 v1.0 的 token：
  // primary → --a1、secondary → --a2、surface → --card、text → --fg、textSecondary → --fg2、border → --line
  dark: {
    name: 'dark',
    colors: {
      primary: 'var(--a1)',          // #6D8BFF 藍紫主色
      secondary: 'var(--a2)',        // #3FE0C8 青綠輔色
      background: '#0A0C10',         // --bg
      surface: 'var(--card)',        // rgba(255,255,255,.042)
      text: 'var(--fg)',             // #F2F4F8
      textSecondary: 'var(--fg2)',   // #C7CDD9
      border: 'var(--line)',         // rgba(255,255,255,.09)
      error: '#ff6b9d',
      success: '#4ade80',
      warning: '#fbbf24'
    }
  },
  light: {
    name: 'light',
    colors: {
      primary: 'var(--a1)',          // #3B5BDB 淺色主色
      secondary: 'var(--a2)',        // #0FA98F 淺色輔色
      background: '#F7F8FB',         // --bg
      surface: 'var(--card)',        // #FFFFFF
      text: 'var(--fg)',             // #101422
      textSecondary: 'var(--fg2)',   // #2C3446
      border: 'var(--line)',         // rgba(16,20,34,.10)
      error: '#ef4444',
      success: '#22c55e',
      warning: '#f59e0b'
    }
  },
  auto: {
    name: 'auto'
  }
};

export function ThemeProvider({ children }) {
  const [themeName, setThemeName] = useState(() => {
    const saved = localStorage.getItem('theme');
    return saved || 'auto';
  });
  
  const [resolvedTheme, setResolvedTheme] = useState(themes.dark);
  
  useEffect(() => {
    // Determine actual theme based on preference
    let actualTheme = themeName;
    
    if (themeName === 'auto') {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      actualTheme = prefersDark ? 'dark' : 'light';
    }
    
    setResolvedTheme(themes[actualTheme] || themes.dark);
    
    // Apply theme to document
    document.documentElement.setAttribute('data-theme', actualTheme);
    localStorage.setItem('theme', themeName);
    
    // Apply CSS variables
    const theme = themes[actualTheme] || themes.dark;
    const root = document.documentElement;
    
    Object.entries(theme.colors).forEach(([key, value]) => {
      root.style.setProperty(`--color-${key}`, value);
    });
    
  }, [themeName]);
  
  // Listen for system theme changes when in auto mode
  useEffect(() => {
    if (themeName !== 'auto') return;
    
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    
    const handleChange = (e) => {
      const actualTheme = e.matches ? 'dark' : 'light';
      setResolvedTheme(themes[actualTheme]);
      document.documentElement.setAttribute('data-theme', actualTheme);
    };
    
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, [themeName]);
  
  const setTheme = (name) => {
    if (themes[name] || name === 'auto') {
      setThemeName(name);
    }
  };
  
  const toggleTheme = () => {
    setThemeName(current => {
      if (current === 'dark') return 'light';
      if (current === 'light') return 'auto';
      return 'dark';
    });
  };
  
  return (
    <ThemeContext.Provider value={{
      theme: resolvedTheme,
      themeName,
      setTheme,
      toggleTheme,
      isDark: resolvedTheme.name === 'dark'
    }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}

export default ThemeContext;
