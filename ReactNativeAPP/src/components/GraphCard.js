import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { LineChart } from "react-native-gifted-charts";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../theme/ThemeContext";

function GraphCard() {
    const data = [
        { value: 4, label: "Jan" },
        { value: 3, label: "Fev" },
        { value: 5, label: "Mar" },
        { value: 2, label: "Abr" },
        { value: 6, label: "Mai" },
        { value: 5, label: "Jun" },
        { value: 7, label: "Jul" },
    ];

    const { theme, themeMode } = useTheme();

    const styles = () => ({
        shadowWrapper: {
            marginBottom: 16,
            borderRadius: 18,

            ...(themeMode === "light"
                ? {
                    shadowColor: "#000",
                    shadowOpacity: 0.08,
                    shadowOffset: { width: 0, height: 6 },
                    shadowRadius: 12,
                    elevation: 4,
                }
                : {
                    shadowColor: "#000",
                    shadowOpacity: 0.9,
                    shadowOffset: { width: 0, height: 14 },
                    shadowRadius: 28,
                    elevation: 16,
                }),
        },

        card: {
            borderRadius: 18,
            overflow: "hidden",

            paddingVertical: 16,
            paddingHorizontal: 10,

            backgroundColor:
                themeMode === "dark"
                    ? "#020617"
                    : "#F9FAFB",

            borderWidth: themeMode === "dark" ? 1 : 0,
            borderColor: "rgba(255,255,255,0.06)",
        },
        header: {
            flexDirection: "row",
            justifyContent: "space-between",
            marginBottom: 14,
        },

        title: {
            fontSize: 18,
            fontWeight: "600",
            // color: "#0f172a",
        },

        subtitle: {
            fontSize: 13,
            color: "#64748b",
            marginTop: 3,
        },

        growthContainer: {
            flexDirection: "row",
            alignItems: "center",
            gap: 4,
        },

        growthText: {
            color: "#16a34a",
            fontWeight: "600",
        },
    });
    const themedStyles = styles(themeMode);

    return (
        <View style={themedStyles.shadowWrapper}>
            <View style={themedStyles.card}>
                {/* Header */}
                <View style={themedStyles.header}>
                    <View>
                        <Text style={[themedStyles.title, { color: theme.colors.text }]}>Performace - 6 meses</Text>
                        <Text style={[themedStyles.subtitle, { color: theme.colors.text }]}>Visitas</Text>
                    </View>

                    <View style={themedStyles.growthContainer}>
                        <Ionicons name="trending-up-outline" size={16} color="#16a34a" />
                        <Text style={[themedStyles.growthText, { color: theme.colors.text }]}>+12%</Text>
                    </View>
                </View>

                {/* Chart */}
                <LineChart
                    data={data}
                    areaChart
                    curved
                    thickness={3}
                    hideDataPoints
                    startFillColor="#3b82f6"
                    endFillColor="#3b82f6"
                    startOpacity={0.25}
                    endOpacity={0.02}
                    color="#2563eb"
                    yAxisColor="#cbd5e1"
                    xAxisColor="#cbd5e1"
                    yAxisTextStyle={{ color: "#64748b" }}
                    xAxisLabelTextStyle={{ color: "#64748b", paddingLeft: 15 }}
                    rulesColor="#e2e8f0"
                    noOfSections={4}
                    maxValue={6}
                    spacing={45}
                    initialSpacing={5}
                    height={180}
                />
            </View>
        </View>
    );
}

export default GraphCard;