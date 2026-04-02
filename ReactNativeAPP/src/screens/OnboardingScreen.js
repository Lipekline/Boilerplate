import {
  View,
  Text,
  StyleSheet,
  Image,
  Dimensions,
  Animated,
  TouchableOpacity,
} from 'react-native';

import { useI18n } from '../i18n/I18nContext';

import AsyncStorage from '@react-native-async-storage/async-storage';
import { useState, useRef } from 'react';
import { useTheme } from '../theme/ThemeContext';

const { width } = Dimensions.get('window');

const slidesImages = [
  require('../../assets/onboarding/onboarding1.png'),
  require('../../assets/onboarding/onboarding2.png'),
  require('../../assets/onboarding/onboarding3.png'),
];

export default function OnboardingScreen({ navigation }) {
  const { t } = useI18n();
  const i18n = t('OnboardingScreenTranslation');

  const { theme } = useTheme();
  const styles = createStyles(theme);

  const scrollX = useRef(new Animated.Value(0)).current;
  const [dontShowAgain, setDontShowAgain] = useState(false);

  const handleFinish = async () => {
    if (dontShowAgain) {
      await AsyncStorage.setItem('@onboarding_seen', 'true');
    }
    navigation.replace('Login');
  };

  return (
    <View style={styles.container}>
      <Animated.FlatList
        data={i18n.slides}
        keyExtractor={(_, index) => String(index)}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { x: scrollX } } }],
          { useNativeDriver: false }
        )}
        renderItem={({ item, index }) => (
          <View style={styles.slide}>
            <Image source={slidesImages[index]} style={styles.image} />

            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.description}>{item.description}</Text>

            {index === i18n.slides.length - 1 && (
              <>
                <TouchableOpacity style={styles.button} onPress={handleFinish}>
                  <Text style={styles.buttonText}>
                    {i18n.startButton}
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.checkboxContainer}
                  onPress={() => setDontShowAgain(!dontShowAgain)}
                >
                  <View
                    style={[
                      styles.checkbox,
                      dontShowAgain && styles.checked,
                    ]}
                  />
                  <Text style={styles.checkboxText}>
                    {i18n.dontShowAgain}
                  </Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        )}
      />

      {/* Dots */}
      <View style={styles.dots}>
        {i18n.slides.map((_, i) => {
          const inputRange = [
            (i - 1) * width,
            i * width,
            (i + 1) * width,
          ];

          const dotWidth = scrollX.interpolate({
            inputRange,
            outputRange: [8, 16, 8],
            extrapolate: 'clamp',
          });

          return (
            <Animated.View
              key={i}
              style={[styles.dot, { width: dotWidth }]}
            />
          );
        })}
      </View>
    </View>
  );
}


const createStyles = (theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
      paddingTop: 80,
    },
    slide: {
      width,
      alignItems: 'center',
      padding: 32,
    },
    image: {
      width: '80%',
      height: 250,
      resizeMode: 'contain',
      marginBottom: 40,
    },
    title: {
      fontSize: 26,
      fontWeight: 'bold',
      color: theme.colors.text,
      marginBottom: 12,
      textAlign: 'center',
    },
    description: {
      fontSize: 16,
      color: theme.colors.text,
      textAlign: 'center',
      marginBottom: 40,
    },
    button: {
      backgroundColor: theme.colors.primary,
      paddingVertical: 14,
      paddingHorizontal: 40,
      borderRadius: 12,
      marginTop: 20,
    },
    buttonText: {
      color: theme.colors.card,
      fontSize: 16,
      fontWeight: '600',
    },
    dots: {
      flexDirection: 'row',
      justifyContent: 'center',
      marginBottom: 30,
    },
    dot: {
      height: 8,
      borderRadius: 4,
      backgroundColor: theme.colors.primary,
      marginHorizontal: 4,
    },
    checkboxContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 16,
    },
    checkbox: {
      width: 20,
      height: 20,
      borderWidth: 2,
      borderColor: theme.colors.primary,
      marginRight: 10,
      borderRadius: 4,
    },
    checked: {
      backgroundColor: theme.colors.primary,
    },
    checkboxText: {
      fontSize: 14,
      color: theme.colors.text,
    },
  });
