import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useTheme } from '../theme/ThemeContext';

function Card({
    children,
    borderColor,
    backgroundColor,
    headerColor,
    header, // agora é JSX
    padding = 20,
    marginTop,
    marginLeft,
    marginRight,
    marginBottom,
    style,
}) {
    const { theme } = useTheme();

    const showHeader = headerColor || header;

    return (
        <View
            style={[
                styles.container,
                {
                    borderColor: borderColor || theme.colors.border,
                    marginTop: marginTop,
                    marginLeft: marginLeft,
                    marginRight: marginRight,
                    marginBottom: marginBottom,
                },
                style,
            ]}
        >
            {showHeader && (
                <View
                    style={[
                        styles.header,
                        {
                            backgroundColor:
                                headerColor || theme.colors.primary,
                        },
                    ]}
                >
                    {header}
                </View>
            )}

            <View
                style={[
                    styles.content,
                    {
                        backgroundColor:
                            backgroundColor || theme.colors.card,
                        padding,
                    },
                ]}
            >
                {children}
            </View>
        </View>
    );
}

export default Card;

const styles = StyleSheet.create({
    container: {
        borderWidth: 1,
        borderRadius: 12,
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 6,
        shadowOffset: { width: 0, height: 3 },
        elevation: 4,
    },
    header: {
        height: 40,
        justifyContent: 'center',
        paddingHorizontal: 16,
    },
    content: {
        flex: 1,
    },
});