import { Pressable, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const CustomCheckbox = ({ label, value, onChange }) => {
    return (
        <Pressable
            onPress={onChange}
            style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: 8
            }}
        >
            <View
                style={{
                    width: 22,
                    height: 22,
                    borderRadius: 6,
                    borderWidth: 2,
                    borderColor: value ? '#008058' : '#CBD5E1',
                    backgroundColor: value ? '#008058' : 'transparent',
                    alignItems: 'center',
                    justifyContent: 'center'
                }}
            >
                {value && (
                    <Ionicons name="checkmark" size={14} color="#fff" />
                )}
            </View>

            <Text style={{ fontSize: 14, color: '#334155', fontWeight: '500' }}>
                {label}
            </Text>
        </Pressable>
    );
};

export default CustomCheckbox;