import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { BarChart } from "react-native-gifted-charts";
import { useTheme } from "../theme/ThemeContext";

function WeeklyChart() {
    const data = [
        { value: 4, label: "Seg" },
        { value: 3, label: "Ter" },
        { value: 5, label: "Qua" },
        { value: 2, label: "Qui" },
        { value: 6, label: "Sex" },
        { value: 5, label: "Sáb" },
        { value: 0, label: "Dom" },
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
        title: {
            fontSize: 18,
            fontWeight: "600",
            marginBottom: 4,
        },

        subtitle: {
            fontSize: 14,
            color: "#6B7280",
            marginBottom: 14,
        },
    });

    const themedStyles = styles(themeMode);

    return (
        <View style={themedStyles.shadowWrapper}>
            <View style={themedStyles.card}>
                <Text style={[themedStyles.title, { color: theme.colors.text }]}>Atividade da Semana</Text>
                <Text style={[themedStyles.subtitle, { color: theme.colors.text }]}>Visitas por dia</Text>

                <BarChart
                    data={data}
                    barWidth={20}
                    barBorderRadius={6}
                    spacing={18}
                    // roundedTop
                    // roundedBottom
                    hideRules={false}
                    rulesColor="#E5E7EB"
                    xAxisColor="#D1D5DB"
                    yAxisColor="#D1D5DB"
                    yAxisTextStyle={{ color: "#9CA3AF", fontSize: 14 }}
                    xAxisLabelTextStyle={{ color: "#9CA3AF", fontSize: 14 }}
                    noOfSections={4}
                    maxValue={6}
                    frontColor="#34D399"
                    isAnimated
                />
            </View>
        </View>
    );
}

export default WeeklyChart;