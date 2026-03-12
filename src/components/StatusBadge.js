import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS } from '../styles/theme';

export default function StatusBadge({ isOffline }) {
  return (
    <View style={[styles.badge, { backgroundColor: isOffline ? COLORS.danger : '#4CAF50' }]}>
      <Text style={styles.text}>{isOffline ? "P2P MESH ACTIVE (OFFLINE)" : "ONLINE"}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12 },
  text: { color: '#FFF', fontSize: 10, fontWeight: 'bold' }
});