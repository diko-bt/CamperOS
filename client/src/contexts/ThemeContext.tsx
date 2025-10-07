import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { useUser } from './UserContext';
import type { Theme } from '@shared/schema';

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const { currentUser, updateProfile } = useUser();
  const [theme, setThemeState] = useState<Theme>('light');

  // Sync theme with current user
  useEffect(() => {
    if (currentUser) {
      setThemeState(currentUser.theme);
    }
  }, [currentUser?.id, currentUser?.theme]);

  // Apply theme to DOM
  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('light', 'dark', 'ocean');
    root.classList.add(theme);
  }, [theme]);

  const setTheme = async (newTheme: Theme) => {
    if (currentUser) {
      setThemeState(newTheme);
      await updateProfile(currentUser.id, { theme: newTheme });
    }
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used within ThemeProvider');
  return context;
}
