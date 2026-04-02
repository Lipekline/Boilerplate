import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen';
import VisitasScreen from '../screens/VisitasScreen';
import { Pressable } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useTheme } from '../theme/ThemeContext';
import { useDispatch } from 'react-redux';
import { clearHome } from '../store/slices/homeSlice';
import ConfirmationScreen from '../screens/ConfirmationScreen';
import ProfileScreen from '../screens/ProfileScreen';
import AboutScreen from '../screens/AboutScreen';
import SuporteScreen from '../screens/SuporteScreen';

const Stack = createNativeStackNavigator();

export default function ProfileStack({ initialRoute }) {
    const { theme } = useTheme();

    const dispatch = useDispatch();

    return (
        <Stack.Navigator
        >
            <Stack.Screen options={({ navigation }) => ({
                headerTitleAlign: 'center',
            })} name="Configurações" component={ProfileScreen} />
            <Stack.Screen options={({ navigation }) => ({
                headerLeft: () => (
                    <Pressable
                        onPress={() => { navigation.goBack(); dispatch(clearHome()) }}
                    >
                        <MaterialIcons
                            name="keyboard-arrow-left"
                            size={24}
                            color={theme.colors.text}
                        />
                    </Pressable>
                ),
                headerTitleAlign: 'center',
            })} name="Sobre o Aplicativo" component={AboutScreen} />
            <Stack.Screen options={({ navigation }) => ({
                headerLeft: () => (
                    <Pressable
                        onPress={() => { navigation.goBack(); dispatch(clearHome()) }}
                    >
                        <MaterialIcons
                            name="keyboard-arrow-left"
                            size={24}
                            color={theme.colors.text}
                        />
                    </Pressable>
                ),
                headerTitleAlign: 'center',
            })} name="Suporte TI" component={SuporteScreen} />
        </Stack.Navigator>
    );
}
