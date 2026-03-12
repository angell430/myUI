import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { COLORS } from '../styles/theme';

export default function CustomButton({ title, onPress, type = 'primary' }) {
  return (
    <TouchableOpacity 
      style={[styles.btn, { backgroundColor: type === 'primary' ? COLORS.primary : COLORS.secondary }]} 
      onPress={onPress}
    >
      <Text style={[styles.text, { color: type === 'primary' ? '#FFF' : COLORS.primary }]}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  btn: { padding: 15, borderRadius: 12, alignItems: 'center', marginVertical: 5, elevation: 2 },
  text: { fontWeight: 'bold', fontSize: 16 }
});