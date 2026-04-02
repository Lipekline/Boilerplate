import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen';
import VisitasScreen from '../screens/VisitasScreen';
import { Pressable } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useTheme } from '../theme/ThemeContext';
import { useDispatch } from 'react-redux';
import { clearHome } from '../store/slices/homeSlice';
import ConfirmationScreen from '../screens/ConfirmationScreen';
import NewClientScreen from '../screens/NewClientScreen';
import SearchParceiroScreen from '../screens/SearchParceiroScreen';
import WhatsappScreen from '../screens/WhatsappScreen';

const Stack = createNativeStackNavigator();

export default function HomeStack({ initialRoute }) {
    const { theme } = useTheme();

    const dispatch = useDispatch();

    return (
        <Stack.Navigator
        >
            <Stack.Screen options={{ headerShown: false }} name="HomeSreen" component={HomeScreen} />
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
            })} name="Visitas" component={VisitasScreen} />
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
            })} name="Novo Cliente" component={NewClientScreen} />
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
            })} name="Busca Parceiro" component={SearchParceiroScreen} />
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
            })} name="Whatsapp" component={WhatsappScreen} />
            <Stack.Screen options={{ headerShown: false }} name="Confirmation" component={ConfirmationScreen} />
        </Stack.Navigator>
    );
}
