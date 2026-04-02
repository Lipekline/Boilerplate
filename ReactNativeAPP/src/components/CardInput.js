import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../theme/ThemeContext";

export const CardInput = ({
    title,
    subtitle,
    icon,
    selected,
    onPress,
    color,
    children
}) => {

    const { theme } = useTheme();

    return (
        <TouchableOpacity
            activeOpacity={0.8}
            onPress={onPress}
            style={[
                styles.card,
                {
                    borderColor: theme.colors.border,
                    backgroundColor: theme.colors.card,
                },
            ]}
        >
            <View style={styles.leftContent}>
                <View style={[styles.iconContainer, { backgroundColor: color }]}>
                    {icon}
                </View>

                <View>
                    <Text style={[styles.title, { color: theme.colors.text }]}>{title}</Text>
                    <Text style={styles.subtitle}>{subtitle}</Text>
                </View>
            </View>

            <View style={{ marginTop: 12 }}>
                {children}
            </View>

        </TouchableOpacity >
    );
};

const styles = StyleSheet.create({
    card: {
        borderWidth: 2,
        borderRadius: 16,
        padding: 16,
        marginBottom: 20,
        flexDirection: "Column",
        justifyContent: "space-between",
        // alignItems: "center",
    },

    leftContent: {
        flexDirection: "row",
        alignItems: "center",
        gap: 12,
    },

    iconContainer: {
        width: 44,
        height: 44,
        borderRadius: 12,
        justifyContent: "center",
        alignItems: "center",
    },

    title: {
        fontSize: 16,
        fontWeight: "600",
    },

    subtitle: {
        fontSize: 13,
        color: "#6B7280",
    },

    radioOuter: {
        width: 18,
        height: 18,
        borderRadius: 9,
        borderWidth: 2,
        justifyContent: "center",
        alignItems: "center",
    },

    radioInner: {
        width: 8,
        height: 8,
        borderRadius: 4,
    },
});
