import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS } from '../styles/theme';

export default function AIScreen() {
  const [inputText, setInputText] = useState('');

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
      style={styles.container}
    >
      {/* Top Status Bar - Borneo Deep Forest Green */}
      <LinearGradient colors={['#004D40', '#00695C']} style={styles.header}>
        <Text style={styles.headerTitle}>HORNBILL AI (Borneo Offline)</Text>
        <Text style={styles.headerSubtitle}>Sarawak & Sabah Database: v2.4 Active</Text>
      </LinearGradient>
      
      <ScrollView style={styles.chatBox} contentContainerStyle={{ paddingBottom: 20 }}>
        {/* AI Initial Greeting */}
        <View style={styles.msgLeft}>
          <Text style={styles.msgText}>Selamat Sejahtera. I am Hornbill AI. There is no cellular signal, but I am running on your local device. How can I assist you in this Borneo region?</Text>
        </View>
        
        {/* Typical Borneo Emergency Scenario - Bright Yellow Accent */}
        <LinearGradient 
          colors={[COLORS?.accent || '#FFD600', '#FBC02D']} 
          style={styles.msgRight} 
          start={{x: 0, y: 0}} 
          end={{x: 1, y: 0}}
        >
          <Text style={styles.msgTextBlack}>Water level is rising in Kapit. Where is the nearest evacuation center?</Text>
        </LinearGradient>

        {/* Professional AI Response */}
        <View style={styles.msgLeft}>
          <Text style={styles.msgText}>Analyzing Kapit (Sarawak) elevation data... 🔍</Text>
          <Text style={[styles.msgText, { marginTop: 8 }]}>
            The nearest safe zone is **Kapit Indoor Stadium**. 
            {"\n\n"}⚠️ Warning: Avoid the riverbank of **Batang Rajang**. Our P2P mesh network reports flash floods near the wharf.
          </Text>
        </View>
      </ScrollView>

      {/* Bottom Input Section */}
      <View style={styles.inputArea}>
        <TextInput 
          style={styles.input} 
          placeholder="Type emergency query..." 
          value={inputText}
          onChangeText={setInputText}
          placeholderTextColor="#999"
        />
        <TouchableOpacity style={styles.sendButton}>
          <Text style={styles.sendButtonText}>Send</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F0F2F0' },
  header: { height: 120, justifyContent: 'center', alignItems: 'center', paddingTop: 40, borderBottomLeftRadius: 20, borderBottomRightRadius: 20 },
  headerTitle: { color: '#FFF', fontWeight: 'bold', fontSize: 18, letterSpacing: 1 },
  headerSubtitle: { color: '#B2DFDB', fontSize: 11, marginTop: 4, textTransform: 'uppercase' },
  chatBox: { flex: 1, padding: 15 },
  msgLeft: { backgroundColor: '#FFF', padding: 15, borderRadius: 18, borderTopLeftRadius: 2, alignSelf: 'flex-start', maxWidth: '85%', marginBottom: 15, elevation: 3, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4 },
  msgRight: { padding: 15, borderRadius: 18, borderTopRightRadius: 2, alignSelf: 'flex-end', maxWidth: '85%', marginBottom: 15, elevation: 3 },
  msgText: { color: '#2C3E50', lineHeight: 22, fontSize: 15 },
  msgTextBlack: { color: '#000', fontWeight: '600', fontSize: 15 },
  inputArea: { flexDirection: 'row', padding: 15, backgroundColor: '#FFF', borderTopWidth: 1, borderColor: '#EEE', alignItems: 'center' },
  input: { flex: 1, backgroundColor: '#F5F5F5', paddingHorizontal: 20, paddingVertical: 12, borderRadius: 30, marginRight: 10, fontSize: 16, borderWidth: 1, borderColor: '#E0E0E0' },
  sendButton: { backgroundColor: '#004D40', paddingVertical: 12, paddingHorizontal: 20, borderRadius: 25 },
  sendButtonText: { color: '#FFF', fontWeight: 'bold' }
});