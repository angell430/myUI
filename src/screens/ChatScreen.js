import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function ChatScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>P2P Chat Room (Offline)</Text>
      <TouchableOpacity 
        style={styles.backButton} 
        onPress={() => navigation.goBack()}
      >
        <Text style={{color: '#FFF'}}>Back to Home</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#004D40' },
  text: { fontSize: 20, color: '#FFD600', marginBottom: 20 },
  backButton: { padding: 15, backgroundColor: '#00796B', borderRadius: 10 }
});