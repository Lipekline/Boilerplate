import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
// Você pode usar o react-native-vector-icons ou expo-icons para o checkmark
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTheme } from '../theme/ThemeContext';

const CheckboxItem = ({ label, borderSelect, isChecked, onPress }) => {

    const { themeMode, theme } = useTheme();

    return (
        <TouchableOpacity
            style={[
                styles.container,
                isChecked && styles.containerChecked, // Aplica estilo ativo se marcado
                {
                    backgroundColor: themeMode === 'light' ? '#e8e8e8' : '#16213d',
                    borderColor: isChecked ? (borderSelect || '#A8E6CF') : 'transparent'
                }

            ]}
            onPress={onPress}
            activeOpacity={0.7}
        >
            <View style={[styles.checkbox,
            { backgroundColor: isChecked ? (borderSelect || '#007BFF') : (themeMode === 'light' ? '#495057' : '#495057') }

            ]}>
                {isChecked && <MaterialCommunityIcons name="check" size={16} color="#FFF" />}
            </View>
            <Text style={[styles.label, isChecked && styles.labelChecked, { color: theme.colors.text }]}>
                {label}
            </Text>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
        paddingHorizontal: 16,
        marginBottom: 8,
        borderRadius: 8,
        // backgroundColor: '#F8F9FA', // Fundo padrão (cinza bem claro)
        borderWidth: 1,
        borderColor: 'transparent',
    },
    containerChecked: {
        backgroundColor: '#E8F6F3', // Fundo verde claro do item ativo
        borderColor: '#A8E6CF', // Borda verde claro do item ativo
    },
    checkbox: {
        width: 24,
        height: 24,
        borderRadius: 4,
        backgroundColor: '#495057', // Cor do checkbox desmarcado
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    checkboxChecked: {
        backgroundColor: '#007BFF', // Cor azul do checkbox marcado
    },
    label: {
        fontSize: 16,
    },
    labelChecked: {
        color: '#0056b3', // Opcional: mudar cor do texto se marcado
    }
});

export default CheckboxItem;