import { View, Text, StyleSheet, TouchableOpacity, Button, Switch, ScrollView } from 'react-native';
import { useTheme } from '../theme/ThemeContext';
import { MaterialIcons, Feather, FontAwesome, Ionicons, FontAwesome6, MaterialCommunityIcons, FontAwesome5, Entypo, AntDesign } from '@expo/vector-icons';

import AsyncStorage from '@react-native-async-storage/async-storage';



import { useI18n } from '../i18n/I18nContext';
import { logout, logoutAsync } from '../store/slices/authSlice';
import { useDispatch, useSelector } from 'react-redux';
import { clearHome } from '../store/slices/homeSlice';
import ProfileItem from '../components/ProfileItem';
import ThemeToggle from '../components/ThemeToggle';
import { useState } from 'react';
import { useNavigation } from '@react-navigation/native';



export default function ProfileScreen() {
  const { toggleTheme, themeMode, theme } = useTheme();
  const styles = createStyles(theme);

  const { changeLanguage, language } = useI18n();
  const dispatch = useDispatch();

  const [notificacoesAtivas, setNotificacoesAtivas] = useState(false);

  const handleLimpaStorage = async () => {
    await AsyncStorage.clear();
  };

  const handleLogout = () => {
    dispatch(clearHome());      // 🔥 limpa estado do home imediatamente
    dispatch(logout());        // 🔥 limpa estado imediatamente
    dispatch(logoutAsync());   // limpa AsyncStorage
  };

  const user = useSelector((state) => state.auth.user);

  const navigation = useNavigation();


  return (
    <ScrollView>
      <View style={styles.container}>
        <View style={{ alignItems: 'center', marginBottom: 80 }}>
          <Text style={styles.title}>{user.apelido}</Text>
          <Text style={styles.subtitle}>{user.email}</Text>
          <Text style={styles.subtitle2}>Codigo de Consultor: {user.consultor_codigo}</Text>
        </View>

        <ProfileItem rightContent={<ThemeToggle />} icone={<AntDesign name="moon" size={20} color={theme.colors.text} />} label='Modo escuro' />
        <ProfileItem rightContent={<Switch
          value={notificacoesAtivas}
          onValueChange={(value) => setNotificacoesAtivas(value)}
          trackColor={{ false: "#ccc", true: "#5AB7FC" }}
          thumbColor={notificacoesAtivas ? "#fff" : "#f4f3f4"}
        />}
          icone={<Ionicons name="notifications" size={24} color={theme.colors.text} />} label='Notificações' />
        <ProfileItem onPress={() => navigation.navigate('Sobre o Aplicativo')} icone={<Entypo name="info" size={20} color={theme.colors.text} />} label='Sobre o Aplicativo' />
        <ProfileItem onPress={() => navigation.navigate('Suporte TI')} icone={<MaterialIcons name="contact-support" size={24} color={theme.colors.text} />} label='Suporte TI' />

        <TouchableOpacity
          style={{ backgroundColor: '#FFE2E2', padding: 12, borderRadius: 8, marginTop: 20, width: '100%', alignItems: 'center', borderWidth: 1, borderColor: '#FB3C45' }}
          onPress={handleLogout}
        >
          <Text style={{ color: '#FB3C45', fontWeight: 'bold', fontSize: 16 }}>
            Sair
          </Text>
        </TouchableOpacity>


      </View>
    </ScrollView>

  );
}

const createStyles = (theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      alignItems: 'center',
      // justifyContent: 'center',
      padding: 32,
      marginTop: 30,
      backgroundColor: theme.colors.background,
    },
    title: {
      fontSize: 26,
      fontWeight: 'bold',
      color: theme.colors.text,
    },
    subtitle: {
      fontSize: 16,
      color: theme.colors.text,
      opacity: 0.7,
    },
    subtitle2: {
      fontSize: 14,
      color: theme.colors.text,
      opacity: 0.7,
    },


    button: {
      width: '100%',
      backgroundColor: theme.colors.primary,
      paddingVertical: 14,
      borderRadius: 10,
      alignItems: 'center',
      marginBottom: 16,
    },
    secondaryButton: {
      backgroundColor: 'transparent',
      borderWidth: 1,
      borderColor: theme.colors.primary,
    },
    secondaryButtonText: {
      color: theme.colors.primary,
      fontSize: 14,
      fontWeight: '500',
    },
  });
