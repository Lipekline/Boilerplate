import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
  ScrollView,
  TextInput,
  FlatList,
  Pressable,
  Button
} from 'react-native';
import { useEffect, useState } from 'react';

import { useI18n } from '../i18n/I18nContext';
import { fetchVisitasParceiro } from '../store/slices/homeSlice';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { MaterialIcons, Feather, FontAwesome, Ionicons, FontAwesome6, MaterialCommunityIcons, FontAwesome5, Octicons } from '@expo/vector-icons';



import { useDispatch, useSelector } from 'react-redux';



import { useTheme } from '../theme/ThemeContext';
import Card from '../components/Card';
import { useNavigation } from '@react-navigation/native';
import GraphCard from '../components/GraphCard';
import Separador from '../components/Separador';
import WeeklyChart from '../components/WeeklyChart';


/* ================= MOCK DATA ================= */

const MENU_ITEMS = [
  { id: '1', titleKey: 'Visitas', icon: '📍' },
  { id: '2', titleKey: 'Novo cliente', icon: '👤' },
  { id: '3', titleKey: 'Busca Parceiro', icon: '🔍' },
  { id: '4', titleKey: 'Whatsapp', icon: '🟢' }
];



export default function HomeScreen() {

  const { t } = useI18n();

  const i18n = t('HomeScreenTranslation');

  const dispatch = useDispatch();

  const { theme } = useTheme();
  const styles = createStyles(theme);
  const [codparc, setCodparc] = useState();
  const [loadingSearch, setLoadingSearch] = useState(false);

  const { navigate } = useNavigation();


  const handleSearchVisitar = () => {
    setLoadingSearch(true);
    dispatch(fetchVisitasParceiro({ codparc: Number(codparc) }))
      .unwrap()
      .then(() => {
        setLoadingSearch(false);
      });
  };

  const user = useSelector((state) => state.auth.user);

  const visitasParceiro = useSelector(
    (state) => state.home.visitasParceiro
  );



  const formatUserName = (name) => {
    if (!name) return '';

    return name
      .replace(/^CS\s*/i, '') // remove "CS" no início (case insensitive)
      .toLowerCase()
      .split(' ')
      .filter(Boolean) // remove espaços extras
      .map(
        (word) => word.charAt(0).toUpperCase() + word.slice(1)
      )
      .join(' ');
  };


  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >

        {/* ================= HEADER ================= */}
        <View style={styles.header}>
          <Text style={styles.welcome}>{i18n.welcome}, {user.apelido !== null && formatUserName(user.apelido)}</Text>
          <Text style={styles.subtitle}>Seja Bem-vindo a Área do Consultor</Text>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginLeft: -20, marginRight: -20, paddingHorizontal: 20 }}>

          <TouchableOpacity onPress={() => navigate('Visitas')} style={styles.menuItem}>
            <View style={[styles.IconBackground, { backgroundColor: '#FFE2E2' }]}>
              <Octicons name="location" size={30} color="#FB3C45" />
            </View>
            <Text style={styles.menuText}>
              Visitas
            </Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => navigate('Novo Cliente')} style={[styles.menuItem, { marginLeft: 30 }]}>
            <View style={[styles.IconBackground, { backgroundColor: '#DBEAFE' }]}>
              <Feather name="user" size={24} color="#2B7FFF" />
            </View>
            <Text style={styles.menuText}>
              Novo Cliente
            </Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => navigate('Busca Parceiro')} style={[styles.menuItem, { marginLeft: 30 }]}>
            <View style={[styles.IconBackground, { backgroundColor: '#F1F5F9' }]}>
              <Octicons name="search" size={24} color="#45556C" />
            </View>
            <Text style={styles.menuText}>
              Busca Parceiro
            </Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => navigate('Whatsapp')} style={[styles.menuItem, { marginLeft: 30 }]}>
            <View style={[styles.IconBackground, { backgroundColor: '#DBFCE7' }]}>
              <FontAwesome6 name="whatsapp" size={28} color="#00C950" />
            </View>
            <Text style={styles.menuText}>
              Whatsapp
            </Text>
          </TouchableOpacity>

          <View style={{ width: 30 }} />

        </ScrollView>


        <Separador textStyle={{ fontWeight: 'bold', fontSize: 16 }} texto='Informações do Consultor' />

        {/* ================= CARDS RESUMO ================= */}
        <View style={styles.cardsRow}>
          <SummaryCard label='Visitas Total' value="24" theme={theme} />
          <SummaryCard label='Venda Display' value="5" theme={theme} />
          <SummaryCard label='Pontos Total' value="3.5" theme={theme} />
        </View>

        <WeeklyChart />
        <GraphCard />

      </ScrollView>
    </SafeAreaView>
  );
}


function SummaryCard({ label, value, theme }) {
  return (
    <View
      style={{
        flex: 1,
        padding: 16,
        borderRadius: 14,
        backgroundColor: theme.colors.card,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: theme.colors.border,
      }}
    >
      <Text style={{ fontSize: 22, fontWeight: 'bold', color: theme.colors.primary }}>
        {value}
      </Text>
      <Text style={{ fontSize: 12, opacity: 0.7, color: theme.colors.text, textAlign: 'center' }}>
        {label}
      </Text>
    </View>
  );
}


const createStyles = (theme) =>
  StyleSheet.create({
    container: {
      padding: 20,
      gap: 20,
      backgroundColor: theme.colors.background,
    },

    header: { gap: 4 },
    welcome: { fontSize: 26, fontWeight: 'bold', color: theme.colors.text },
    subtitle: { fontSize: 14, opacity: 0.7, color: theme.colors.text },

    searchBox: {
      backgroundColor: theme.colors.card,
      borderRadius: 14,
      paddingHorizontal: 16,
      borderWidth: 1,
      borderColor: theme.colors.border,
      flexDirection: 'row',
      justifyContent: 'space-between',
      width: '100px',
    },
    searchInput: { width: 220, height: 48, color: theme.colors.text },

    cardsRow: { flexDirection: 'row', gap: 12 },

    viewSearch: {
      flexDirection: 'row',
      gap: 12,
      // borderWidth: 1,
      // borderColor: '#000',
    },

    buttonSearch: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      justifyContent: 'center',
      backgroundColor: '#007bff',
      borderRadius: 8,
      padding: 10,
      width: 90
    },

    menuItem: {
      marginTop: 10,
      justifyContent: 'center',
      alignItems: 'center',
    },
    IconBackground: {
      width: 70,
      height: 70,
      borderRadius: 100,
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: 10
    },
    menuIcon: { fontSize: 26 },
    menuText: { fontSize: 12, color: theme.colors.text },
    tag: { padding: 5, borderRadius: 8, backgroundColor: '#D4183D', width: 120 }


  });
