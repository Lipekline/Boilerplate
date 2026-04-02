import React from "react";
import {
    Modal,
    View,
    Text,
    TouchableOpacity,
    StyleSheet
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../theme/ThemeContext";

export default function ValidationModal({
    visible,
    errors,
    onClose,
    onNavigateToField,
}) {

    const { theme } = useTheme()

    return (
        <Modal
            visible={visible}
            transparent
            animationType="slide"
        >

            <TouchableOpacity style={[styles.overlay]} onPressOut={onClose}>

                <View
                    style={[
                        styles.container,
                        { backgroundColor: theme.colors.background }
                    ]}
                >

                    <View style={styles.header}>

                        <Ionicons
                            name="alert-circle-outline"
                            size={28}
                            color="#FF5A5F"
                        />

                        <View>

                            <Text
                                style={[
                                    styles.title,
                                    { color: theme.colors.text }
                                ]}
                            >
                                Campos obrigatórios não preenchidos
                            </Text>

                            <Text style={styles.subtitle}>
                                {errors.length} campos precisam ser preenchidos
                            </Text>

                        </View>

                    </View>


                    {errors.map((item, index) => (

                        <TouchableOpacity
                            key={index}
                            style={styles.errorItem}
                            onPress={() => {
                                onNavigateToField(item.field)
                                onClose()
                            }}
                        >

                            <View style={styles.numberBadge}>
                                <Text style={styles.badgeText}>
                                    {index + 1}
                                </Text>
                            </View>

                            <View style={{ flex: 1 }}>
                                <Text
                                    style={[
                                        styles.fieldTitle,
                                        { color: theme.colors.text }
                                    ]}
                                >
                                    {item.label}
                                </Text>

                                <Text style={styles.fieldSubtitle}>
                                    {item.message}
                                </Text>
                            </View>

                            <Ionicons
                                name="chevron-forward"
                                size={22}
                                color="#888"
                            />

                        </TouchableOpacity>

                    ))}


                    <TouchableOpacity
                        style={styles.closeButton}
                        onPress={onClose}
                    >

                        <Text style={styles.closeText}>
                            Entendi
                        </Text>

                    </TouchableOpacity>

                </View>

            </TouchableOpacity>

        </Modal>
    )
}

const styles = StyleSheet.create({

    overlay: {
        justifyContent: "flex-end",
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.45)"

    },

    container: {
        maxHeight: "55%",
        padding: 20,
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        borderTopWidth: 2,
        borderLeftWidth: 2,
        borderRightWidth: 2,
        borderColor: "#FF5A5F",
        borderRadius: 12,
        padding: 12,
    },

    header: {
        flexDirection: "row",
        gap: 12,
        marginBottom: 18
    },

    title: {
        fontSize: 16,
        fontWeight: "600"
    },

    subtitle: {
        fontSize: 13,
        color: "#999"
    },

    errorItem: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 14
    },

    numberBadge: {
        width: 26,
        height: 26,
        borderRadius: 13,
        backgroundColor: "#FF5A5F",
        alignItems: "center",
        justifyContent: "center",
        marginRight: 12
    },

    badgeText: {
        color: "#FFF",
        fontWeight: "600"
    },

    fieldTitle: {
        fontSize: 15,
        fontWeight: "600"
    },

    fieldSubtitle: {
        fontSize: 12,
        color: "#999"
    },

    closeButton: {
        marginTop: 14,
        backgroundColor: "#2A2F45",
        padding: 14,
        borderRadius: 14,
        alignItems: "center"
    },

    closeText: {
        color: "#FFF",
        fontWeight: "600"
    }

})