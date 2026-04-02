import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';



import { Provider, useDispatch } from 'react-redux';
import { store } from './src/store';

import RootStack from './src/navigation/RootStack';
import { ThemeProvider, useTheme } from './src/theme/ThemeContext';
import { restoreSession } from './src/store/slices/authSlice';

import { I18nProvider } from './src/i18n/I18nContext';


function AppContent({ initialRoute }) {
  const { theme, themeMode } = useTheme();

  return (
    <NavigationContainer theme={theme}>
      <RootStack initialRoute={initialRoute} />
      <StatusBar style={themeMode === 'dark' ? 'light' : 'dark'} />
    </NavigationContainer>
  );
}

function AppBootstrap() {
  const dispatch = useDispatch();
  const [initialRoute, setInitialRoute] = useState(null);

  useEffect(() => {
    const bootstrap = async () => {
      try {
        const token = await AsyncStorage.getItem('@token');
        const user = await AsyncStorage.getItem('@user');

        if (token && user) {
          dispatch(
            restoreSession({
              user: JSON.parse(user),
              token,
            })
          );

          setInitialRoute('Tabs');
          return;
        }

        const seen = await AsyncStorage.getItem('@onboarding_seen');

        setInitialRoute(
          seen === 'true'
            ? 'Login'
            : 'Onboarding'
        );
      } catch (err) {
        console.log('Erro bootstrap:', err);
        setInitialRoute('Login');
      }
    };

    bootstrap();
  }, []);

  if (!initialRoute) return null;

  return <AppContent initialRoute={initialRoute} />;
}

export default function App() {
  return (
    <Provider store={store}>
      <ThemeProvider>
        <I18nProvider>
          <AppBootstrap />
        </I18nProvider>
      </ThemeProvider>
    </Provider>
  );
}
