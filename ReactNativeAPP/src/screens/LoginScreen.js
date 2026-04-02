import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ActivityIndicator,
} from 'react-native';
import { useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { useDispatch, useSelector } from 'react-redux';
import { login } from '../store/slices/authSlice';

import { useTheme } from '../theme/ThemeContext';
import { useI18n } from '../i18n/I18nContext';

export default function LoginScreen({ navigation }) {
  const { theme } = useTheme();
  const styles = createStyles(theme);

  const { t } = useI18n();
  const i18n = t('LoginScreenTranslation');

  const dispatch = useDispatch();
  const { loading, error } = useSelector((state) => state.auth);

  const [user, setUser] = useState('naves');
  const [password, setPassword] = useState('123456');
  const [rememberMe, setRememberMe] = useState(false);

  const handleLogin = () => {
    dispatch(login({ user, password, rememberMe }))
      .unwrap()
      .then(() => {
        navigation.replace('Tabs');
      });
  };

  const handleLimpaStorage = async () => {
    await AsyncStorage.clear();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{i18n.title}</Text>

      {/* Usuario */}
      <TextInput
        style={styles.input}
        placeholder={i18n.userPlaceholder}
        placeholderTextColor={theme.colors.border}
        autoCapitalize="none"
        value={user}
        onChangeText={setUser}
      />

      {/* SENHA */}
      <TextInput
        style={styles.input}
        placeholder={i18n.passwordPlaceholder}
        placeholderTextColor={theme.colors.border}
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      {/* REMEMBER ME */}
      <TouchableOpacity
        style={styles.checkboxContainer}
        onPress={() => setRememberMe(!rememberMe)}
      >
        <View
          style={[
            styles.checkbox,
            rememberMe && styles.checkboxChecked,
          ]}
        />
        <Text style={styles.checkboxText}>
          {i18n.rememberMe}
        </Text>
      </TouchableOpacity>

      {/* ERRO */}
      {error && <Text style={styles.errorText}>{error}</Text>}

      {/* BOTÃO LOGIN */}
      <TouchableOpacity
        style={styles.button}
        onPress={handleLogin}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color={theme.colors.card} />
        ) : (
          <Text style={styles.buttonText}>
            {i18n.loginButton}
          </Text>
        )}
      </TouchableOpacity>

      {/* LIMPAR STORAGE */}
      <TouchableOpacity
        style={[styles.button, styles.secondaryButton]}
        onPress={handleLimpaStorage}
      >
        <Text style={styles.secondaryButtonText}>
          {i18n.clearStorage}
        </Text>
      </TouchableOpacity>
    </View>
  );
}



const createStyles = (theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      padding: 32,
      backgroundColor: theme.colors.background,
    },
    title: {
      fontSize: 26,
      marginBottom: 32,
      fontWeight: 'bold',
      color: theme.colors.text,
    },
    input: {
      width: '100%',
      borderWidth: 1,
      borderColor: theme.colors.border,
      borderRadius: 10,
      padding: 14,
      marginBottom: 16,
      color: theme.colors.text,
    },
    checkboxContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      alignSelf: 'flex-start',
      marginBottom: 20,
    },
    checkbox: {
      width: 18,
      height: 18,
      borderRadius: 4,
      borderWidth: 1,
      borderColor: theme.colors.primary,
      marginRight: 10,
    },
    checkboxChecked: {
      backgroundColor: theme.colors.primary,
    },
    checkboxText: {
      color: theme.colors.text,
      fontSize: 14,
    },
    button: {
      width: '100%',
      backgroundColor: theme.colors.primary,
      paddingVertical: 14,
      borderRadius: 10,
      alignItems: 'center',
      marginBottom: 16,
    },
    buttonText: {
      color: theme.colors.card,
      fontSize: 16,
      fontWeight: '600',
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
    errorText: {
      color: 'red',
      marginBottom: 12,
      textAlign: 'center',
    },
  });