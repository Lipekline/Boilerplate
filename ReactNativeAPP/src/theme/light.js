import { DefaultTheme } from '@react-navigation/native';
import { colors } from './colors';

export const LightTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: colors.primary,
    background: '#ffffff',
    card: '#ffffff',
    text: '#111827',
    textOutline: '#f8fafc',
    border: '#e5e7eb',
    notification: colors.secondary,
    tabiconoutline: 'grey',
    tabicon: '#007bff',
    borderCard: '#E5E7EB',
    backgroundInput: '#F8FAFC',
    backgroundInputOutline: '#FFFFFF',
    borderInput: '#E2E8F0',
    placeholderColor: '#c9c9c9',
  },
};
