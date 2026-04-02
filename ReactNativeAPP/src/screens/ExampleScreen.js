import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  ScrollView,
  FlatList,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { useEffect } from 'react';

import { useDispatch, useSelector } from 'react-redux';
import {
  fetchHomeData,
  fetchHomeBanners,
  fetchHomeHighlights,
} from '../store/slices/homeSlice';

import { useTheme } from '../theme/ThemeContext';
import ThemeToggle from '../components/ThemeToggle';

/* ================= MOCK DATA ================= */

const MENU_ITEMS = [
  { id: '1', title: 'Ofertas', icon: '🔥' },
  { id: '2', title: 'Cupons', icon: '🎟️' },
  { id: '3', title: 'Eletrônicos', icon: '📱' },
  { id: '4', title: 'Mercado', icon: '🛒' },
  { id: '5', title: 'Games', icon: '🎮' },
  { id: '6', title: 'Moda', icon: '👕' },
  { id: '7', title: 'Casa', icon: '🏠' },
  { id: '8', title: 'Favoritos', icon: '⭐' },
];

const MOCK_BANNERS = [
  { id: '1', title: 'Mega Promoção 🔥', subtitle: 'Até 70% OFF' },
  { id: '2', title: 'Cupons Exclusivos 🎟️', subtitle: 'Só hoje' },
  { id: '3', title: 'Frete Grátis 🚚', subtitle: 'Em produtos selecionados' },
];

const MOCK_PRODUCTS = [
  { id: '1', name: 'Headset Gamer', price: 199.9, discount: 30 },
  { id: '2', name: 'Smartwatch', price: 299.9, discount: 20 },
  { id: '3', name: 'Mouse RGB', price: 99.9, discount: 40 },
  { id: '4', name: 'Teclado Mecânico', price: 249.9, discount: 15 },
];

/* ================= COMPONENT ================= */

export default function ExampleScreen() {
  const { theme } = useTheme();
  const styles = createStyles(theme);

  const dispatch = useDispatch();

  const {
    data,
    banners,
    highlights,
    loadingData,
    loadingBanners,
    loadingHighlights,
    dataError,
    bannersError,
    highlightsError,
  } = useSelector((state) => state.home);

  useEffect(() => {
    dispatch(fetchHomeData());
    dispatch(fetchHomeBanners());
    dispatch(fetchHomeHighlights());
  }, []);

    // 🔹 observar banners no console
  useEffect(() => {
    if (banners?.length > 0) {
      console.log('BANNERS DO REDUCER:', banners);
    }
  }, [banners]);

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      {/* ================= HEADER ================= */}
      <View style={styles.header}>
        <Text style={styles.welcome}>Olá 👋</Text>
        <Text style={styles.subtitle}>Economize hoje com as melhores ofertas</Text>
      </View>

      {/* ================= SEARCH ================= */}
      <View style={styles.searchBox}>
        <TextInput
          placeholder="Buscar produtos, cupons..."
          placeholderTextColor={theme.colors.text + '88'}
          style={styles.searchInput}
        />
      </View>

      {/* ================= CARDS RESUMO ================= */}
      <View style={styles.cardsRow}>
        <SummaryCard label="Ofertas" value="128" theme={theme} />
        <SummaryCard label="Cupons" value="32" theme={theme} />
        <SummaryCard label="Novos" value="9" theme={theme} />
      </View>

      {/* ================= MENU ================= */}
      <FlatList
        data={MENU_ITEMS}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ gap: 12 }}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.menuItem}>
            <Text style={styles.menuIcon}>{item.icon}</Text>
            <Text style={styles.menuText}>{item.title}</Text>
          </TouchableOpacity>
        )}
      />

      {/* ================= BANNERS MOCK ================= */}
      <FlatList
        data={MOCK_BANNERS}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ gap: 16 }}
        renderItem={({ item }) => (
          <View style={styles.bannerCard}>
            <Text style={styles.bannerTitle}>{item.title}</Text>
            <Text style={styles.bannerSubtitle}>{item.subtitle}</Text>
          </View>
        )}
      />

      {/* ================= PRODUTOS DESTAQUE ================= */}
      <Text style={styles.sectionTitle}>Destaques 🔥</Text>

      <FlatList
        data={MOCK_PRODUCTS}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ gap: 12 }}
        renderItem={({ item }) => (
          <View style={styles.productCard}>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>-{item.discount}%</Text>
            </View>
            <Text style={styles.productName}>{item.name}</Text>
            <Text style={styles.productPrice}>
              R$ {item.price.toFixed(2)}
            </Text>
          </View>
        )}
      />

      {/* ================= CTA ================= */}
      <TouchableOpacity style={styles.ctaButton}>
        <Text style={styles.ctaText}>Ver todas as ofertas</Text>
      </TouchableOpacity>

      {/* ================= HOME REAL ================= */}
      <Text style={styles.sectionTitle}>Dados da API</Text>

      {loadingData && <ActivityIndicator color={theme.colors.primary} />}
      {dataError && <Text style={styles.error}>{dataError}</Text>}

      {data && (
        <View style={styles.card}>
          <Text style={styles.cardText}>
            {JSON.stringify(data, null, 2)}
          </Text>
        </View>
      )}

      {/* ================= BANNERS REAIS ================= */}
      <Text style={styles.sectionTitle}>Banners (API)</Text>

      {loadingBanners && <ActivityIndicator />}
      {bannersError && <Text style={styles.warning}>{bannersError}</Text>}

      {banners?.length > 0 && (
        <View style={styles.card}>
          <Text style={styles.cardText}>
            {JSON.stringify(banners, null, 2)}
          </Text>
        </View>
      )}

      {/* 🔹 DESTAQUES (quando ativar a API) */}

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Destaques</Text>

        {loadingHighlights && (
          <ActivityIndicator size="small" color={theme.colors.primary} />
        )}

        {highlightsError && (
          <Text style={styles.warning}>
            {highlightsError}
          </Text>
        )}
      </View>

      <ThemeToggle />
    </ScrollView>
  );
}

/* ================= COMPONENTS ================= */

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
      <Text style={{ fontSize: 12, opacity: 0.7, color: theme.colors.text }}>
        {label}
      </Text>
    </View>
  );
}

/* ================= STYLES ================= */

const createStyles = (theme) =>
  StyleSheet.create({
    container: {
      padding: 20,
      gap: 24,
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
    },
    searchInput: { height: 48, color: theme.colors.text },

    cardsRow: { flexDirection: 'row', gap: 12 },

    menuItem: {
      width: 90,
      height: 90,
      borderRadius: 16,
      backgroundColor: theme.colors.card,
      justifyContent: 'center',
      alignItems: 'center',
      borderWidth: 1,
      borderColor: theme.colors.border,
    },
    menuIcon: { fontSize: 26 },
    menuText: { fontSize: 12, color: theme.colors.text },

    bannerCard: {
      width: 260,
      padding: 20,
      borderRadius: 18,
      backgroundColor: theme.colors.primary,
    },
    bannerTitle: { fontSize: 18, fontWeight: 'bold', color: '#fff' },
    bannerSubtitle: { fontSize: 14, color: '#fff', opacity: 0.9 },

    sectionTitle: { fontSize: 18, fontWeight: '600', color: theme.colors.text },

    productCard: {
      width: 160,
      padding: 16,
      borderRadius: 16,
      backgroundColor: theme.colors.card,
      borderWidth: 1,
      borderColor: theme.colors.border,
    },
    productName: { fontSize: 14, fontWeight: '600', color: theme.colors.text },
    productPrice: { fontSize: 14, color: theme.colors.primary, marginTop: 6 },

    badge: {
      position: 'absolute',
      top: 10,
      right: 10,
      backgroundColor: theme.colors.notification,
      paddingHorizontal: 8,
      paddingVertical: 2,
      borderRadius: 8,
    },
    badgeText: { fontSize: 10, color: '#fff', fontWeight: 'bold' },

    ctaButton: {
      backgroundColor: theme.colors.primary,
      padding: 16,
      borderRadius: 14,
      alignItems: 'center',
    },
    ctaText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },

    card: {
      padding: 16,
      borderRadius: 12,
      backgroundColor: theme.colors.card,
      borderWidth: 1,
      borderColor: theme.colors.border,
    },
    cardText: { fontSize: 12, color: theme.colors.text },

    error: { color: 'red' },
    warning: { color: theme.colors.notification },
  });
