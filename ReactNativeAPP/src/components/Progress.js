import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

// import { Container } from './styles';

const Progress = ({ currentStep }) => {
    const percent = (currentStep / 5) * 100;

    return (
        <View style={{ marginTop: 20 }}>
            <Text style={{ fontSize: 12 }}>
                Etapa {currentStep} de 5
            </Text>

            <View style={styles.progressBackground}>
                <View
                    style={[
                        styles.progressFill,
                        { width: `${percent}%` },
                    ]}
                />
            </View>

            <Text style={{ alignSelf: "flex-end" }}>
                {percent}%
            </Text>
        </View>
    );
};

export default Progress;

const styles = StyleSheet.create({

    progressBackground: {
        height: 6,
        backgroundColor: "#E5E7EB",
        borderRadius: 10,
        marginTop: 5,
    },

    progressFill: {
        height: 6,
        backgroundColor: "#334155",
        borderRadius: 10,
    },

});