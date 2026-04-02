import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const StepperActions = ({ currentStep, totalSteps, onNext, onPrev, onSave }) => {

    const isFirst = currentStep === 1;
    const isLast = currentStep === totalSteps;

    return (
        <View style={styles.container}>

            {/* SEMPRE mostra navegação */}
            <View style={styles.row}>

                <TouchableOpacity
                    onPress={onPrev}
                    disabled={isFirst}
                    style={[
                        styles.button,
                        styles.secondaryButton,
                        isFirst && styles.disabled
                    ]}
                >
                    <Text style={styles.secondaryText}>‹ Anterior</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    onPress={onNext}
                    disabled={isLast}
                    style={[
                        styles.button,
                        styles.primaryButton,
                        isLast && styles.disabled
                    ]}
                >
                    <Text style={styles.primaryText}>Próximo ›</Text>
                </TouchableOpacity>

            </View>

            {/* Botão salvar aparece JUNTO no último step */}
            {isLast && (
                <TouchableOpacity
                    onPress={onSave}
                    style={[styles.button, styles.saveButton]}
                >
                    <Text style={styles.saveText}>
                        ✓ Salvar Visita
                    </Text>
                </TouchableOpacity>
            )}

        </View>
    );
};

export default StepperActions;

const styles = StyleSheet.create({
    container: {
        marginTop: 25,
        marginBottom: 10
    },

    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: 10,
        marginBottom: 10
    },

    button: {
        flex: 1,
        height: 44,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center'
    },

    primaryButton: {
        backgroundColor: '#334155'
    },

    secondaryButton: {
        backgroundColor: '#F1F5F9'
    },

    saveButton: {
        backgroundColor: '#334155',
        height: 48
    },

    primaryText: {
        color: '#FFF',
        fontWeight: '600',
        fontSize: 14
    },

    secondaryText: {
        color: '#334155',
        fontWeight: '500',
        fontSize: 14
    },

    saveText: {
        color: '#FFF',
        fontWeight: '600',
        fontSize: 15
    },

    disabled: {
        opacity: 0.4
    }
});