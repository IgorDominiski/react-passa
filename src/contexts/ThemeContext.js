import React, { createContext, useContext } from 'react';

// Cores do tema CBF
export const theme = {
  colors: {
    primary: 'rgb(153, 42, 187)', // CBF Blue
    secondary: '#6bca3f', // CBF Yellow
    green: '#0b6b3a', // CBF Green
    dark: 'rgb(120, 30, 150)', // CBF Dark
    white: '#FFFFFF',
    black: '#000000',
    gray: {
      light: '#f6f8fb',
      medium: '#64748b',
      dark: '#4a5568',
    },
    background: '#FFFFFF',
    text: '#333333',
    textLight: '#64748b',
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
  },
  borderRadius: {
    sm: 4,
    md: 8,
    lg: 12,
    xl: 20,
    full: 999,
  },
  typography: {
    h1: {
      fontSize: 32,
      fontWeight: '800',
      lineHeight: 40,
    },
    h2: {
      fontSize: 24,
      fontWeight: '700',
      lineHeight: 32,
    },
    h3: {
      fontSize: 20,
      fontWeight: '600',
      lineHeight: 28,
    },
    body: {
      fontSize: 16,
      fontWeight: '400',
      lineHeight: 24,
    },
    caption: {
      fontSize: 14,
      fontWeight: '400',
      lineHeight: 20,
    },
    small: {
      fontSize: 12,
      fontWeight: '400',
      lineHeight: 16,
    },
  },
};

const ThemeContext = createContext(theme);

export const ThemeProvider = ({ children }) => {
  return (
    <ThemeContext.Provider value={theme}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme deve ser usado dentro de ThemeProvider');
  }
  return context;
};

