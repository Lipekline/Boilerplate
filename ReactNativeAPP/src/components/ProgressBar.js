import React from 'react';
import { View, StyleSheet, Text } from 'react-native';

// import { Container } from './styles';

const ProgressBar = ({ campo, max, color }) => {
    const progress = campo.length / max;
    return (
        <View style={styles.progressContainer}>
            <View style={styles.progressBackground}>
                <View
                    style={[
                        styles.progressFill,
                        { width: `${progress * 100}%`, backgroundColor: color }
                    ]}
                />
            </View>

            <Text style={styles.counter}>
                {campo.length}/{max}
            </Text>
        </View>
    );
}

export default ProgressBar;

const styles = StyleSheet.create({
    container: {
        width: '100%',
    },

    input: {
        borderWidth: 1,
        borderRadius: 10,
        minHeight: 120,
        padding: 12,
    },

    progressContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 8
    },

    progressBackground: {
        flex: 1,
        height: 6,
        backgroundColor: '#d9d9d9',
        borderRadius: 4,
        overflow: 'hidden',
        marginRight: 8
    },

    progressFill: {
        height: 6,
    },

    counter: {
        fontSize: 12,
        color: '#2c3e50'
    }
});