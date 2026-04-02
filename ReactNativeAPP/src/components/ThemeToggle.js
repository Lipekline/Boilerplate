import React, { useEffect, useRef, useState } from "react";
import {
  View,
  Pressable,
  StyleSheet,
  Animated,
} from "react-native";
import { useTheme } from "../theme/ThemeContext";
import { Ionicons } from '@expo/vector-icons';

export default function ThemeToggle() {
  const { toggleTheme, themeMode } = useTheme();
  const darkTheme = themeMode === "dark";


  const translateX = useRef(new Animated.Value(0)).current;
  const bgAnim = useRef(new Animated.Value(0)).current;
  const starsOpacity = useRef(new Animated.Value(0)).current;
  const cloudsTranslate = useRef(new Animated.Value(0)).current;
  const sunPulse = useRef(new Animated.Value(1)).current;

  const toggleThemeFunc = () => {
    const next = !darkTheme;

    Animated.parallel([
      Animated.timing(translateX, {
        toValue: next ? 26 : 0,
        duration: 400,
        useNativeDriver: false,
      }),

      Animated.timing(bgAnim, {
        toValue: next ? 1 : 0,
        duration: 400,
        useNativeDriver: false,
      }),

      Animated.timing(starsOpacity, {
        toValue: next ? 1 : 0,
        duration: 400,
        useNativeDriver: false,
      }),
    ]).start();

    toggleTheme();
  };

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(sunPulse, {
          toValue: 1.1,
          duration: 900,
          useNativeDriver: true,
        }),
        Animated.timing(sunPulse, {
          toValue: 1,
          duration: 900,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  const sliderColor = bgAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["#60a5fa", "#000"],
  });

  const circleColor = bgAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["yellow", "white"],
  });


  useEffect(() => {
    const isDark = themeMode === "dark";

    translateX.setValue(isDark ? 26 : 0);
    bgAnim.setValue(isDark ? 1 : 0);
    starsOpacity.setValue(isDark ? 1 : 0);

    Animated.loop(
      Animated.sequence([
        Animated.timing(cloudsTranslate, {
          toValue: 4,
          duration: 2000,
          useNativeDriver: true,
        }),
        Animated.timing(cloudsTranslate, {
          toValue: -4,
          duration: 2000,
          useNativeDriver: true,
        }),
      ])
    ).start();

  }, [themeMode]);
  return (
    <Pressable onPress={toggleThemeFunc}>
      <Animated.View
        style={[
          styles.slider,
          { backgroundColor: sliderColor },
        ]}
      >
        {/* estrelas */}
        <Animated.View
          style={[
            styles.starsContainer,
            { opacity: starsOpacity },
          ]}
        >
          <View style={styles.star} />
          <View style={[styles.star, styles.starSmall]} />
          <View style={[styles.star, styles.starMedium]} />
        </Animated.View>

        {/* nuvens modo light */}
        {!darkTheme && (
          <Animated.View
            style={[
              styles.cloudWrapper,
              {
                transform: [{ translateX: cloudsTranslate }],
              },
            ]}
          >
            <View style={styles.cloud}>
              <View style={styles.cloudBubble1} />
              <View style={styles.cloudBubble2} />
            </View>
          </Animated.View>
        )}

        {/* botão sol / lua */}
        <Animated.View
          style={[
            styles.circle,
            {
              backgroundColor: circleColor,
              transform: [{ translateX }],
            },
          ]}
        >
          {darkTheme ? (
            <>
              <View style={styles.moonDot1} />
              <View style={styles.moonDot2} />
              <View style={styles.moonDot3} />
            </>
          ) : (
            <Animated.View style={{ transform: [{ scale: sunPulse }] }}>
              <Ionicons name="sunny" size={16} color="#FDB813" />
            </Animated.View>
          )}
        </Animated.View>
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  slider: {
    width: 60,
    height: 32,
    borderRadius: 34,
    justifyContent: "center",
    paddingHorizontal: 4,
    overflow: "hidden",
  },

  circle: {
    width: 22,
    height: 22,
    borderRadius: 50,
    position: "absolute",
    left: 4,
    bottom: 6,
    justifyContent: "center",
    alignItems: "center",
  },

  starsContainer: {
    position: "absolute",
    left: 6,
    top: 4,
    flexDirection: "row",
  },

  star: {
    width: 6,
    height: 6,
    backgroundColor: "white",
    borderRadius: 6,
    marginRight: 3,
    top: 3
  },

  starSmall: {
    width: 4,
    height: 4,
  },

  starMedium: {
    width: 5,
    height: 5,
  },

  moonDot1: {
    position: "absolute",
    width: 6,
    height: 6,
    borderRadius: 6,
    backgroundColor: "gray",
    top: 3,
    left: 10,
  },

  moonDot2: {
    position: "absolute",
    width: 10,
    height: 10,
    borderRadius: 10,
    backgroundColor: "gray",
    top: 10,
    left: 2,
  },

  moonDot3: {
    position: "absolute",
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: "gray",
    top: 12,
    left: 15,
  },
  cloudWrapper: {
    position: "absolute",
    right: 8,
    top: 8,
  },

  cloud: {
    width: 20,
    height: 8,
    backgroundColor: "#fff",
    borderRadius: 10,

    shadowColor: "#fff",
    shadowOpacity: 0.4,
    shadowRadius: 4,
  },
  cloudWrapper: {
    position: "absolute",
    right: 10,
    top: 10,
  },

  cloud: {
    width: 18,
    height: 6,
    backgroundColor: "#fff",
    borderRadius: 6,
  },

  cloudBubble1: {
    position: "absolute",
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#fff",
    top: -4,
    left: 2,
  },

  cloudBubble2: {
    position: "absolute",
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#fff",
    top: -3,
    right: 2,
  },
  sunGlow: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: "rgba(253,184,19,0.25)",
    justifyContent: "center",
    alignItems: "center",
  }
});