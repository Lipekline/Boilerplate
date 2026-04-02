import React from 'react';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../theme/ThemeContext';

// import { Container } from './styles';

const Container = ({
    children,
    borderColor,
    backgroundColor,
    padding = 20,
    style,
    useSafeArea
}) => {

    const { theme } = useTheme();

    const Wrapper = useSafeArea ? SafeAreaView : View;

    return (
        <Wrapper style={{ flex: 1 }}>
            <View
                style={[
                    {
                        borderColor: borderColor || theme.colors.border,
                        backgroundColor: backgroundColor || theme.colors.card,
                        paddingHorizontal: padding,
                        flex: 1
                    },
                    style,
                ]}
            >
                {children}
            </View>
        </Wrapper>
    );
}

export default Container;