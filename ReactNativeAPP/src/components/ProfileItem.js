import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { MaterialIcons, Feather, FontAwesome, Ionicons, FontAwesome6, MaterialCommunityIcons, FontAwesome5 } from '@expo/vector-icons';
import { useTheme } from '../theme/ThemeContext';

// import { Container } from './styles';

const ProfileItem = ({ icone, label, rightContent, onPress }) => {
  const { theme } = useTheme();
  return (
    <Pressable style={[styles.container, { borderBottomColor: theme.colors.border }]} onPress={onPress}>
      <View style={styles.containerIcon}>
        {icone}
        <Text style={[styles.textoItem, { color: theme.colors.text }]}>
          {label}
        </Text>
      </View>
      <View style={styles.containerRight}>
        {rightContent}
        <MaterialIcons name="keyboard-arrow-right" size={24} color={theme.colors.text} />
      </View>
    </Pressable>
  );
}

export default ProfileItem;

const styles = StyleSheet.create({
  container: {
    width: '100%',
    borderBottomWidth: 1,
    // borderBottomColor: '#eee',
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  textoItem: {
    fontSize: 16,
    // color: '#333',
    fontWeight: 'bold'
  },
  containerIcon: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 24,
  },
  containerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 24,
  }
});