import React, { useState, useEffect } from "react";
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    Modal,
    FlatList,
} from "react-native";

const MultiSelectChips = ({
    options = [],
    value = [],
    single = false,
    backgroundColor,
    borderColor = "#DDD",
    chipColor = "#FFF",
    chipBorder = "#DDD",
    label,
    addButton,
    addButtonColor,
    marginTop,
    marginBottom,
    marginRight,
    marginLeft,
    onChange = () => { },
}) => {

    // transforma value em array sempre
    const normalizeValue = (val) => {
        if (!val) return [];
        if (Array.isArray(val)) return val;

        if (single) {
            if (typeof val === "object") return [val];

            const found = options.find((o) => o.id === val);
            return found ? [found] : [];
        }

        return [];
    };

    const [selected, setSelected] = useState(normalizeValue(value));
    const [modalVisible, setModalVisible] = useState(false);

    useEffect(() => {

        const normalized = normalizeValue(value);

        const currentIds = selected.map(i => i.id).sort().join(',');
        const newIds = normalized.map(i => i.id).sort().join(',');

        if (currentIds !== newIds) {
            setSelected(normalized);
        }

    }, [value]);

    const toggleItem = (item) => {

        if (single) {
            const updated = [item];
            setSelected(updated);
            onChange(item); // retorna item único
            setModalVisible(false);
            return;
        }

        const exists = selected.find((i) => i.id === item.id);

        let updated;

        if (exists) {
            updated = selected.filter((i) => i.id !== item.id);
        } else {
            updated = [...selected, item];
        }

        setSelected(updated);
        onChange(updated);
    };

    const removeItem = (id) => {
        const updated = selected.filter((i) => i.id !== id);
        setSelected(updated);
        onChange(updated);
    };

    const selectedLabel =
        single && selected.length > 0 ? selected[0].label : addButton;

    return (
        <View
            style={{
                marginTop,
                marginBottom,
                marginLeft,
                marginRight,
            }}
        >

            {label && <View>{label}</View>}

            <View
                style={[
                    styles.container,
                    {
                        backgroundColor: backgroundColor,
                        borderColor: borderColor,
                        marginTop: label ? 10 : 0,
                    },
                ]}
            >

                {!single && (
                    <View style={styles.chipsContainer}>
                        {selected.map((item) => (
                            <TouchableOpacity
                                key={item.id}
                                onPress={() => removeItem(item.id)}
                            >
                                <View
                                    style={[
                                        styles.chip,
                                        {
                                            backgroundColor: chipColor,
                                            borderColor: chipBorder,
                                        },
                                    ]}
                                >
                                    <Text style={styles.chipText}>
                                        {item.label}
                                    </Text>

                                    <Text style={styles.remove}>✕</Text>
                                </View>
                            </TouchableOpacity>
                        ))}
                    </View>
                )}

                <TouchableOpacity
                    onPress={() => setModalVisible(true)}
                >
                    <Text
                        style={[
                            styles.addText,
                            {
                                color: addButtonColor,
                                marginTop:
                                    !single && selected.length > 0 ? 10 : 0,
                            },
                        ]}
                    >
                        {selectedLabel}
                    </Text>
                </TouchableOpacity>
            </View>

            <Modal visible={modalVisible} transparent animationType="slide">

                <TouchableOpacity
                    style={styles.modalContainer}
                    activeOpacity={1}
                    onPressOut={() => setModalVisible(false)}
                >

                    <TouchableOpacity
                        activeOpacity={1}
                        style={styles.modalBox}
                    >

                        <FlatList
                            data={options}
                            keyExtractor={(item) => item.id.toString()}
                            renderItem={({ item }) => {

                                const selectedItem = selected.find(
                                    (i) => i.id === item.id
                                );

                                return (
                                    <TouchableOpacity
                                        style={styles.option}
                                        onPress={() => toggleItem(item)}
                                    >
                                        <Text>{item.label}</Text>

                                        {selectedItem && <Text>✓</Text>}
                                    </TouchableOpacity>
                                );
                            }}
                        />

                        <TouchableOpacity
                            style={styles.closeButton}
                            onPress={() => setModalVisible(false)}
                        >
                            <Text>Fechar</Text>
                        </TouchableOpacity>

                    </TouchableOpacity>

                </TouchableOpacity>

            </Modal>

        </View>
    );
};

export default MultiSelectChips;

const styles = StyleSheet.create({

    container: {
        borderWidth: 1,
        borderRadius: 12,
        padding: 12,
    },

    chipsContainer: {
        flexDirection: "row",
        flexWrap: "wrap",
    },

    chip: {
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 8,
        borderWidth: 1,
        marginRight: 6,
        marginBottom: 6,
    },

    chipText: {
        marginRight: 6,
    },

    remove: {
        fontSize: 12,
    },

    addText: {
        fontWeight: "500",
        textAlign: "center",
    },

    modalContainer: {
        flex: 1,
        justifyContent: "flex-end",
        backgroundColor: "rgba(0,0,0,0.4)",
    },

    modalBox: {
        backgroundColor: "#FFF",
        padding: 20,
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        maxHeight: "60%",
    },

    option: {
        paddingVertical: 14,
        borderBottomWidth: 1,
        borderBottomColor: "#EEE",
        flexDirection: "row",
        justifyContent: "space-between",
    },

    closeButton: {
        marginTop: 10,
        alignItems: "center",
    },
});