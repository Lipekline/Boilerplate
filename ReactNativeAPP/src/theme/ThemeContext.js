import { createContext, useContext, useEffect, useState } from 'react';
import { useColorScheme } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { LightTheme } from './light';
import { DarkTheme } from './dark';

const ThemeContext = createContext({});

export function ThemeProvider({ children }) {
  const systemTheme = useColorScheme(); // 'light' | 'dark'
  const [themeMode, setThemeMode] = useState(null);

  // 🔹 Carrega o tema salvo ou usa o do sistema
  useEffect(() => {
    const loadTheme = async () => {
      const savedTheme = await AsyncStorage.getItem('@theme_mode');

      if (savedTheme === 'light' || savedTheme === 'dark') {
        setThemeMode(savedTheme);
      } else {
        setThemeMode(systemTheme || 'light');
      }
    };

    loadTheme();
  }, [systemTheme]);

  // 🔹 Troca manual + salva
  const toggleTheme = async () => {
    const newTheme = themeMode === 'light' ? 'dark' : 'light';
    setThemeMode(newTheme);
    await AsyncStorage.setItem('@theme_mode', newTheme);
  };

  if (!themeMode) {
    return null; // depois dá pra colocar splash
  }

  const theme = themeMode === 'dark' ? DarkTheme : LightTheme;

  return (
    <ThemeContext.Provider value={{ themeMode, toggleTheme, theme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
