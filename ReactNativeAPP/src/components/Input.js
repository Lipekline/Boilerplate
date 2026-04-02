import React from 'react';
import { Text, TextInput, View } from 'react-native';
import { useTheme } from '../theme/ThemeContext';

// import { Container } from './styles';

const Input = ({ placeholder,
    label,
    iconLabel,
    marginTop,
    marginLeft,
    marginRight,
    marginBottom,
    marginVertical,
    marginHorizontal,
    value,
    onChangeText,
    outline,
    disabled,
    multiline,
    maxLength,
    error,
    style }) => {

    const { theme } = useTheme();

    return (
        <View style={[
            {
                marginTop: marginTop,
                marginLeft: marginLeft,
                marginRight: marginRight,
                marginBottom: marginBottom,
                marginVertical: marginVertical,
                marginHorizontal: marginHorizontal,
            },
            style,
        ]}>
            {label && (

                <View style={{ marginBottom: 5, flexDirection: 'row', alignItems: 'center' }}>
                    {iconLabel}<Text style={{ color: theme.colors.text }}>{label}</Text>
                </View>
            )}
            <View
                style={{
                    borderRadius: 15,
                    backgroundColor: outline ? theme.colors.backgroundInputOutline : theme.colors.backgroundInput,
                    borderWidth: error ? 2 : 0,
                    borderColor: error ? 'red' : 'transparent',
                    overflow: 'hidden',
                }}
            >
                <TextInput
                    multiline={multiline}
                    placeholderTextColor={theme.colors.placeholderColor}
                    placeholder={placeholder}
                    maxLength={maxLength}
                    style={{
                        color: theme.colors.text,
                        paddingHorizontal: 12,
                        paddingVertical: 12,
                        fontSize: 16,
                        borderWidth: 1,
                        borderColor: error ? 'red' : theme.colors.borderInput,
                    }}
                    value={value}
                    onChangeText={onChangeText}
                    editable={disabled ? false : true}
                    caretHidden={disabled}
                />
            </View>
        </View>
    );
}

export default Input;