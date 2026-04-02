import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MaterialIcons, Feather, Octicons } from '@expo/vector-icons';

import ProfileScreen from '../screens/ProfileScreen';
import { useTheme } from '../theme/ThemeContext';
import HomeStack from './HomeStack';
import ProfileStack from './ProfileStack';

const Tab = createBottomTabNavigator();

export default function TabNavigator() {

  const { theme } = useTheme();

  const getTabIcon = (route, focused, color, size) => {

    // SITE PARA PEGAR OS NOME DOS ICONES E IMPORTAÇÃO NO EXPO: https://icons.expo.fyi/Index

    switch (route.name) {
      case 'Home':
        return <Octicons
          name="home"
          size={size}
          color={color}
        />;

      case 'ProfileStack':
        return (
          <Feather
            name={'settings'}
            size={size}
            color={color}
          />
        );
    }
  };

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) =>
          getTabIcon(route, focused, color, size),
        tabBarActiveTintColor: theme.colors.tabicon,
        tabBarInactiveTintColor: theme.colors.tabiconoutline,
      })}
    >

      <Tab.Screen
        name="Home"
        component={HomeStack}
        options={{ headerShown: false, tabBarIconStyle: { marginTop: 8 } }}
      />

      <Tab.Screen
        name="ProfileStack"
        component={ProfileStack}
        options={{ headerShown: false, title: 'Configurações', tabBarIconStyle: { marginTop: 8 } }}
      />
    </Tab.Navigator>
  );
}
