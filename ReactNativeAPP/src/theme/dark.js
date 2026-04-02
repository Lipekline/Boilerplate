import { DarkTheme as NavigationDarkTheme } from '@react-navigation/native';
import { colors } from './colors';

export const DarkTheme = {
  ...NavigationDarkTheme,
  colors: {
    ...NavigationDarkTheme.colors,
    primary: colors.primary,
    background: '#0f172a',
    card: '#020617',
    text: '#f8fafc',
    textOutline: '#111827',
    border: '#1e293b',
    notification: colors.secondary,
    tabiconoutline: '#fff',
    tabicon: '#007bff',
    backgroundInput: '#0f172a',
    backgroundInputOutline: '#020617',
    borderInput: '#1e293b',
    placeholderColor: '#686868',
  },
};
