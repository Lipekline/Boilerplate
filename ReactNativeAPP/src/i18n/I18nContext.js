import { createContext, useContext, useEffect, useState } from 'react';
import * as Localization from 'expo-localization';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { translations } from './index';

const I18nContext = createContext();

export function I18nProvider({ children }) {
  const [language, setLanguage] = useState('pt');

  useEffect(() => {
    loadLanguage();
  }, []);

  async function loadLanguage() {
    const stored = await AsyncStorage.getItem('@language');

    if (stored) {
      setLanguage(stored);
    } else {
      const deviceLang = Localization.locale.startsWith('pt') ? 'pt' : 'en';
      setLanguage(deviceLang);
      await AsyncStorage.setItem('@language', deviceLang);
    }
  }

  async function changeLanguage(lang) {
    setLanguage(lang);
    await AsyncStorage.setItem('@language', lang);
  }

  function t(screen) {
    return translations[language]?.[screen] || {};
  }

  return (
    <I18nContext.Provider value={{ language, changeLanguage, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  return useContext(I18nContext);
}
