import React, { createContext, useContext, useState, ReactNode } from 'react';

/**
 * Theme colors definition for light and dark modes
 * Modern, clean color palette with subtle gradients and accents
 */
interface ThemeColors {
  background: string;
  backgroundSecondary: string;
  surface: string;
  surfaceElevated: string;
  text: string;
  textSecondary: string;
  textTertiary: string;
  primary: string;
  primaryLight: string;
  primaryDark: string;
  success: string;
  successLight: string;
  danger: string;
  dangerLight: string;
  border: string;
  borderLight: string;
  inputBackground: string;
  completedTask: string;
  shadow: string;
  accent: string;
  cardGradientStart: string;
  cardGradientEnd: string;
  // Priority colors
  priorityLow: string;
  priorityLowLight: string;
  priorityMedium: string;
  priorityMediumLight: string;
  priorityHigh: string;
  priorityHighLight: string;
  // Filter tab colors
  tabActive: string;
  tabInactive: string;
}

/**
 * Theme context value interface
 */
interface ThemeContextType {
  isDark: boolean;
  toggleTheme: () => void;
  colors: ThemeColors;
}

// Light theme - Clean, minimal with soft blues and warm accents
const lightColors: ThemeColors = {
  background: '#F8FAFC',
  backgroundSecondary: '#F1F5F9',
  surface: '#FFFFFF',
  surfaceElevated: '#FFFFFF',
  text: '#0F172A',
  textSecondary: '#64748B',
  textTertiary: '#94A3B8',
  primary: '#6366F1',
  primaryLight: '#E0E7FF',
  primaryDark: '#4F46E5',
  success: '#10B981',
  successLight: '#D1FAE5',
  danger: '#EF4444',
  dangerLight: '#FEE2E2',
  border: '#E2E8F0',
  borderLight: '#F1F5F9',
  inputBackground: '#FFFFFF',
  completedTask: '#F0FDF4',
  shadow: '#64748B',
  accent: '#F59E0B',
  cardGradientStart: '#FFFFFF',
  cardGradientEnd: '#F8FAFC',
  // Priority colors - Light theme
  priorityLow: '#22C55E',
  priorityLowLight: '#DCFCE7',
  priorityMedium: '#F59E0B',
  priorityMediumLight: '#FEF3C7',
  priorityHigh: '#EF4444',
  priorityHighLight: '#FEE2E2',
  // Filter tabs
  tabActive: '#6366F1',
  tabInactive: '#94A3B8',
};

// Dark theme - Rich, sophisticated with vibrant accents
const darkColors: ThemeColors = {
  background: '#0F172A',
  backgroundSecondary: '#1E293B',
  surface: '#1E293B',
  surfaceElevated: '#334155',
  text: '#F8FAFC',
  textSecondary: '#94A3B8',
  textTertiary: '#64748B',
  primary: '#818CF8',
  primaryLight: '#312E81',
  primaryDark: '#6366F1',
  success: '#34D399',
  successLight: '#064E3B',
  danger: '#F87171',
  dangerLight: '#7F1D1D',
  border: '#334155',
  borderLight: '#1E293B',
  inputBackground: '#1E293B',
  completedTask: '#064E3B',
  shadow: '#000000',
  accent: '#FBBF24',
  cardGradientStart: '#1E293B',
  cardGradientEnd: '#0F172A',
  // Priority colors - Dark theme
  priorityLow: '#4ADE80',
  priorityLowLight: '#14532D',
  priorityMedium: '#FBBF24',
  priorityMediumLight: '#78350F',
  priorityHigh: '#F87171',
  priorityHighLight: '#7F1D1D',
  // Filter tabs
  tabActive: '#818CF8',
  tabInactive: '#64748B',
};

// Create context with undefined default
const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

/**
 * Theme Provider component
 * Wraps the app and provides theme context to all children
 */
interface ThemeProviderProps {
  children: ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const [isDark, setIsDark] = useState(false);

  // Toggle between light and dark theme
  const toggleTheme = () => {
    setIsDark((prev) => !prev);
  };

  // Select colors based on current theme
  const colors = isDark ? darkColors : lightColors;

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme, colors }}>
      {children}
    </ThemeContext.Provider>
  );
};

/**
 * Custom hook to use theme context
 * Throws error if used outside ThemeProvider
 */
export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
