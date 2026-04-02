import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../theme/ThemeContext";

export const RadioCardSelector = ({
    options = [],
    selectedValue,
    onChange,
    activeColor = "#7C3AED",
}) => {

    const { theme } = useTheme();

    return (
        <View
            style={[
                styles.container,
                {
                    backgroundColor: theme.colors.backgroundSecondary,
                    borderColor: theme.colors.border,
                },
            ]}
        >
            {options.map((option, index) => {

                const selected = option.value === selectedValue;

                return (
                    <TouchableOpacity
                        key={option.value}
                        activeOpacity={0.8}
                        onPress={() => onChange(option.value)}
                        style={[
                            styles.option,
                            {
                                backgroundColor: selected
                                    ? activeColor + "20"
                                    : "transparent",

                                borderColor: selected
                                    ? activeColor
                                    : "transparent",
                            },
                        ]}
                    >
                        <View style={styles.optionContent}>

                            {option.icon && (
                                <View
                                    style={[
                                        styles.iconContainer,
                                        {
                                            backgroundColor: selected
                                                ? activeColor
                                                : theme.colors.border,
                                        },
                                    ]}
                                >
                                    {option.icon}
                                </View>
                            )}

                            <View>
                                <Text
                                    style={[
                                        styles.title,
                                        {
                                            color: selected
                                                ? activeColor
                                                : theme.colors.text,
                                        },
                                    ]}
                                >
                                    {option.label}
                                </Text>

                                {option.subtitle && (
                                    <Text style={styles.subtitle}>
                                        {option.subtitle}
                                    </Text>
                                )}
                            </View>

                        </View>

                        {selected && (
                            <Ionicons
                                name="checkmark-circle"
                                size={18}
                                color={activeColor}
                            />
                        )}

                    </TouchableOpacity>
                );
            })}
        </View>
    );
};

const styles = StyleSheet.create({

    container: {
        flexDirection: "column",
        borderRadius: 14,
        padding: 4,
        borderWidth: 1,
        gap: 6,
    },

    option: {
        flex: 1,
        borderRadius: 12,
        padding: 10,
        borderWidth: 1,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },

    optionContent: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
    },

    iconContainer: {
        width: 32,
        height: 32,
        borderRadius: 8,
        justifyContent: "center",
        alignItems: "center",
    },

    title: {
        fontSize: 14,
        fontWeight: "600",
    },

    subtitle: {
        fontSize: 12,
        color: "#6B7280",
    },

});