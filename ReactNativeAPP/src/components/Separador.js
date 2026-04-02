import React from "react";
import { View, Text, StyleSheet } from "react-native";

const Separador = ({
    texto,
    color = "#E0E0E0",
    thickness = 1,
    textColor = "#999",
    marginTop,
    marginBottom,
    marginLeft,
    marginRight,
    marginHorizontal,
    marginVertical,
    style,
    textStyle
}) => {
    if (!texto) {
        return (
            <View
                style={[
                    styles.singleLine,
                    {
                        borderBottomColor: color, borderBottomWidth: thickness,
                        marginTop: marginTop,
                        marginBottom: marginBottom,
                        marginLeft: marginLeft,
                        marginRight: marginRight,
                        marginHorizontal: marginHorizontal,
                        marginVertical: marginVertical,
                    },
                    style
                ]}
            />
        );
    }

    return (
        <View style={[styles.container, style]}>
            <View
                style={[
                    styles.line,
                    {
                        borderBottomColor: color, borderBottomWidth: thickness,
                        marginTop: marginTop,
                        marginBottom: marginBottom,
                        marginLeft: marginLeft,
                        marginRight: marginRight,
                        marginHorizontal: marginHorizontal,
                        marginVertical: marginVertical,
                    }
                ]}
            />

            <Text style={[styles.text, { color: textColor }, textStyle]}>
                {texto}
            </Text>

            <View
                style={[
                    styles.line,
                    { borderBottomColor: color, borderBottomWidth: thickness }
                ]}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        alignItems: "center",
        width: "100%"
    },
    line: {
        flex: 1,
        borderBottomWidth: 1
    },
    text: {
        marginHorizontal: 10,
        fontSize: 14
    },
    singleLine: {
        width: "100%"
    }
});

export default Separador;