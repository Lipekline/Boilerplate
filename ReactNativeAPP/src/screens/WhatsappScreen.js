import React from 'react';
import { Text, View } from 'react-native';
import { useTheme } from '../theme/ThemeContext';

// import { Container } from './styles';

const WhatsappScreen = () => {

    const { theme } = useTheme();

    return <View>
        <Text style={{ color: theme.colors.text }}>WhatsappScreen</Text>
    </View>;
}

export default WhatsappScreen;