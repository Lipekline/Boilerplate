import React, { useEffect, useRef, useState } from "react";
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    ActivityIndicator,
    useColorScheme,
    Animated
} from "react-native";

import LottieView from "lottie-react-native";

import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import ConfettiCannon from "react-native-confetti-cannon";
import { useNavigation } from "@react-navigation/native";
import { clearHome } from '../store/slices/homeSlice';
import { useDispatch } from "react-redux";
import { useTheme } from "../theme/ThemeContext";

export default function ConfirmationScreen({
    onComplete,
    isOnline = true,
    loadingDuration = 11100,
    themeOverride = null,
}) {
    const systemTheme = useColorScheme();

    const [messageIndex, setMessageIndex] = useState(0);

    const translateY = useRef(new Animated.Value(20)).current;
    const opacity = useRef(new Animated.Value(0)).current;

    const navigation = useNavigation();

    const dispatch = useDispatch();

    const { theme } = useTheme();

    const loadingMessages = [
        "Processando o envio da sua visita",
        "Conferindo todos os itens marcados",
        "Confirmando dados do cliente",
        "Envio quase pronto..."
    ];


    const isDark = theme === "dark";

    const colors = {
        background: isDark ? "#020617" : "#f8fafc",
        card: isDark ? "#0f172a" : "#ffffff",
        text: isDark ? "#e2e8f0" : "#0f172a",
        subtitle: isDark ? "#94a3b8" : "#64748b",
        buttonDark: isDark ? "#1e293b" : "#0f172a",
    };

    const [state, setState] = useState("loading");
    const [showConfetti, setShowConfetti] = useState(false);

    useEffect(() => {

        let index = 0;

        const animateText = () => {

            Animated.sequence([

                Animated.parallel([

                    Animated.timing(translateY, {
                        toValue: 0,
                        duration: 350,
                        useNativeDriver: true,
                    }),

                    Animated.timing(opacity, {
                        toValue: 1,
                        duration: 350,
                        useNativeDriver: true,
                    })

                ]),

                Animated.delay(2000),

                Animated.parallel([

                    Animated.timing(translateY, {
                        toValue: -20,
                        duration: 350,
                        useNativeDriver: true,
                    }),

                    Animated.timing(opacity, {
                        toValue: 0,
                        duration: 350,
                        useNativeDriver: true,
                    })

                ])

            ]).start(() => {

                index++;

                if (index < loadingMessages.length) {

                    translateY.setValue(20);
                    setMessageIndex(index);
                    animateText();

                }

            });

        };

        animateText();

    }, []);

    useEffect(() => {

        const timer = setTimeout(() => {

            if (isOnline) {

                setState("success");
                setShowConfetti(true);

            } else {

                setState("offline");

            }

        }, loadingDuration);

        return () => clearTimeout(timer);

    }, []);

    return (
        <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
            {showConfetti && (
                <ConfettiCannon count={120} origin={{ x: 200, y: 0 }} fadeOut />
            )}

            {state === "loading" && (
                <View style={styles.center}>
                    <LottieView
                        source={require("../../assets/animations/share.json")}
                        autoPlay
                        loop
                        style={{ width: 220, height: 220 }}
                    />

                    <Animated.Text
                        style={[
                            styles.title,
                            {
                                color: theme.colors.text,
                                opacity: opacity,
                                transform: [{ translateY }]
                            }
                        ]}
                    >
                        {loadingMessages[messageIndex]}
                    </Animated.Text>

                </View>
            )}

            {state === "success" && (
                <View style={styles.center}>
                    <LottieView
                        source={require("../../assets/animations/verification.json")}
                        autoPlay
                        loop={false}
                        style={{ width: 220, height: 220 }}
                    />

                    <Text style={[styles.successTitle, { color: theme.colors.text }]}>
                        Visita enviada com sucesso!
                    </Text>

                    <Text style={[styles.subtitle, { color: colors.subtitle }]}>
                        Suas informações sobre esse parceiro foram enviadas com segurança.
                    </Text>

                    <View
                        style={[
                            styles.card,
                            {
                                backgroundColor: colors.card,
                            },
                        ]}
                    >
                        <Text style={[styles.cardLabel, { color: colors.subtitle }]}>
                            ID da Visita
                        </Text>

                        <Text style={[styles.cardValue, { color: colors.text }]}>
                            #91804
                        </Text>
                    </View>

                    <TouchableOpacity style={styles.button} onPress={() => { navigation.goBack(); dispatch(clearHome()) }}>
                        <Text style={styles.buttonText}>Continuar →</Text>
                    </TouchableOpacity>
                </View>
            )}

            {state === "offline" && (
                <View style={styles.center}>
                    <LinearGradient
                        colors={["#F97316", "#F59E0B"]}
                        style={styles.circle}
                    >
                        <Ionicons
                            name="cloud-offline-outline"
                            size={60}
                            color="white"
                        />
                    </LinearGradient>

                    <Text style={[styles.successTitle, { color: colors.text }]}>
                        Envio pendente
                    </Text>

                    <Text style={[styles.subtitle, { color: colors.subtitle }]}>
                        Sem conexão com internet. Os dados serão enviados automaticamente
                        quando voltar online.
                    </Text>

                    <TouchableOpacity
                        style={[
                            styles.buttonDark,
                            {
                                backgroundColor: colors.buttonDark,
                            },
                        ]}
                        onPress={() => navigation.goBack()}
                    >
                        <Text style={styles.buttonText}>Entendi →</Text>
                    </TouchableOpacity>
                </View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
    },

    center: {
        alignItems: "center",
    },

    circle: {
        width: 140,
        height: 140,
        borderRadius: 100,
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 30,
    },

    title: {
        fontSize: 24,
        fontWeight: "600",
        marginBottom: 10,
        textAlign: "center"
    },

    successTitle: {
        fontSize: 28,
        fontWeight: "bold",
        marginBottom: 12,
        textAlign: "center"
    },

    subtitle: {
        fontSize: 16,
        textAlign: "center",
        marginBottom: 20,
    },

    card: {
        padding: 18,
        borderRadius: 16,
        width: 220,
        alignItems: "center",
        marginBottom: 25,
        elevation: 4,
    },

    cardLabel: {
        fontSize: 14,
    },

    cardValue: {
        fontSize: 16,
        fontWeight: "bold",
        marginTop: 6,
    },

    button: {
        backgroundColor: "#2563eb",
        paddingVertical: 14,
        paddingHorizontal: 40,
        borderRadius: 40,
    },

    buttonDark: {
        paddingVertical: 14,
        paddingHorizontal: 40,
        borderRadius: 40,
    },

    buttonText: {
        color: "white",
        fontSize: 16,
        fontWeight: "600",
    },
});