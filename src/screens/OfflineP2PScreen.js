import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, TextInput, FlatList } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS } from '../styles/theme';

export default function OfflineP2PScreen({ navigation }) {
  const [bluetoothConnected, setBluetoothConnected] = useState(false);
  const [signalStrength, setSignalStrength] = useState(3);
  const [userName, setUserName] = useState('');
  const [userLocation, setUserLocation] = useState('');
  const [userContact, setUserContact] = useState('');
  const [messages, setMessages] = useState([]);
  const [messageInput, setMessageInput] = useState('');

  const mockRescueTeams = [
    { id: 1, name: 'Kapit Fire Department', distance: '0.5km', status: 'Online' },
    { id: 2, name: 'Sarawak Regional Hospital', distance: '2.3km', status: 'Online' },
    { id: 3, name: 'Local Police Station', distance: '1.1km', status: 'Online' },
  ];

  const handleToggleBluetooth = () => {
    setBluetoothConnected(!bluetoothConnected);
  };

  const handleSendDistress = () => {
    if (!userName || !userLocation) {
      alert('Please fill in your name and location first');
      return;
    }
    const distressMsg = {
      id: Math.random(),
      type: 'distress',
      text: `🚨 DISTRESS SIGNAL: ${userName} at ${userLocation} - Contact: ${userContact}`,
      time: new Date().toLocaleTimeString(),
    };
    setMessages([distressMsg, ...messages]);
  };

  const handleSendMessage = () => {
    if (!messageInput.trim()) return;
    const msg = {
      id: Math.random(),
      type: 'message',
      text: messageInput,
      time: new Date().toLocaleTimeString(),
    };
    setMessages([msg, ...messages]);
    setMessageInput('');
  };

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <LinearGradient colors={['#1976D2', '#1565C0']} style={styles.header}>
        <Text style={styles.headerTitle}>OFFLINE P2P MODE</Text>
        <Text style={styles.headerSubtitle}>Bluetooth Emergency Network</Text>
      </LinearGradient>

      {/* Bluetooth Status Card */}
      <View style={styles.statusCard}>
        <View style={styles.statusRow}>
          <Text style={styles.statusLabel}>Bluetooth Status:</Text>
          <TouchableOpacity 
            style={[styles.toggleBtn, bluetoothConnected && styles.toggleBtnActive]}
            onPress={handleToggleBluetooth}
          >
            <Text style={styles.toggleText}>{bluetoothConnected ? '🔵 CONNECTED' : '⚪ OFFLINE'}</Text>
          </TouchableOpacity>
        </View>

        {/* Signal Strength */}
        {bluetoothConnected && (
          <View style={styles.signalRow}>
            <Text style={styles.statusLabel}>Signal Strength:</Text>
            <View style={styles.signalBars}>
              {[1, 2, 3, 4, 5].map((bar) => (
                <View
                  key={bar}
                  style={[
                    styles.signalBar,
                    bar <= signalStrength && styles.signalBarActive,
                  ]}
                />
              ))}
            </View>
          </View>
        )}
      </View>

      {/* User Info Form */}
      <View style={styles.formCard}>
        <Text style={styles.formTitle}>Your Emergency Info</Text>
        
        <TextInput
          placeholder="Full Name"
          placeholderTextColor="#999"
          style={styles.input}
          value={userName}
          onChangeText={setUserName}
        />
        
        <TextInput
          placeholder="Current Location (e.g., Kapit, Sarawak)"
          placeholderTextColor="#999"
          style={styles.input}
          value={userLocation}
          onChangeText={setUserLocation}
        />
        
        <TextInput
          placeholder="Emergency Contact"
          placeholderTextColor="#999"
          style={styles.input}
          value={userContact}
          onChangeText={setUserContact}
        />

        {/* Distress Signal Button */}
        <TouchableOpacity style={styles.distressBtn} onPress={handleSendDistress}>
          <Text style={styles.distressBtnText}>🚨 SEND DISTRESS SIGNAL</Text>
        </TouchableOpacity>
      </View>

      {/* Nearby Rescue Teams */}
      <View style={styles.rescueTeamsCard}>
        <Text style={styles.cardTitle}>Available Rescue Teams</Text>
        {mockRescueTeams.map((team) => (
          <TouchableOpacity key={team.id} style={styles.teamItem}>
            <View>
              <Text style={styles.teamName}>{team.name}</Text>
              <Text style={styles.teamDetails}>{team.distance} • {team.status}</Text>
            </View>
            <Text style={styles.connectBtn}>→</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* P2P Chat Interface */}
      <View style={styles.chatCard}>
        <Text style={styles.cardTitle}>P2P Messages ({messages.length})</Text>
        
        {messages.length === 0 ? (
          <View style={styles.emptyChat}>
            <Text style={styles.emptyChatText}>No messages yet. Send a distress signal to start communication.</Text>
          </View>
        ) : (
          <FlatList
            data={messages}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
              <View style={[styles.message, item.type === 'distress' && styles.distressMessage]}>
                <Text style={styles.messageText}>{item.text}</Text>
                <Text style={styles.messageTime}>{item.time}</Text>
              </View>
            )}
            scrollEnabled={false}
          />
        )}

        {/* Message Input */}
        <View style={styles.inputContainer}>
          <TextInput
            placeholder="Type message..."
            placeholderTextColor="#999"
            style={styles.messageInput}
            value={messageInput}
            onChangeText={setMessageInput}
          />
          <TouchableOpacity style={styles.sendBtn} onPress={handleSendMessage}>
            <Text style={styles.sendBtnText}>Send</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Info Box */}
      <View style={styles.infoBox}>
        <Text style={styles.infoTitle}>⚠️ How It Works</Text>
        <Text style={styles.infoText}>
          1. Enable Bluetooth{'\n'}
          2. Fill your emergency info{'\n'}
          3. Send distress signal{'\n'}
          4. Signal relayed P2P to nearest rescue team{'\n'}
          5. Receive coordination messages via Bluetooth
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5' },
  header: { padding: 20, alignItems: 'center' },
  headerTitle: { color: '#FFF', fontSize: 24, fontWeight: 'bold', marginBottom: 5 },
  headerSubtitle: { color: '#B3E5FC', fontSize: 12 },
  statusCard: { margin: 15, padding: 15, backgroundColor: '#FFF', borderRadius: 12, elevation: 2 },
  statusRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  signalRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  statusLabel: { fontWeight: 'bold', color: '#333' },
  toggleBtn: { backgroundColor: '#DDD', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20 },
  toggleBtnActive: { backgroundColor: '#4CAF50' },
  toggleText: { fontWeight: 'bold', fontSize: 12 },
  signalBars: { flexDirection: 'row', gap: 4 },
  signalBar: { width: 8, height: 20, backgroundColor: '#DDD', borderRadius: 2 },
  signalBarActive: { backgroundColor: '#4CAF50' },
  formCard: { margin: 15, padding: 15, backgroundColor: '#FFF', borderRadius: 12, elevation: 2 },
  formTitle: { fontWeight: 'bold', fontSize: 16, marginBottom: 12, color: '#333' },
  input: { borderWidth: 1, borderColor: '#DDD', borderRadius: 8, padding: 12, marginBottom: 10, color: '#333' },
  distressBtn: { backgroundColor: '#D32F2F', padding: 15, borderRadius: 8, alignItems: 'center', marginTop: 10 },
  distressBtnText: { color: '#FFF', fontWeight: 'bold', fontSize: 14 },
  rescueTeamsCard: { margin: 15, padding: 15, backgroundColor: '#FFF', borderRadius: 12, elevation: 2 },
  cardTitle: { fontWeight: 'bold', fontSize: 16, marginBottom: 12, color: '#333' },
  teamItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: '#EEE' },
  teamName: { fontWeight: 'bold', color: '#333' },
  teamDetails: { fontSize: 12, color: '#666', marginTop: 3 },
  connectBtn: { fontSize: 18 },
  chatCard: { margin: 15, padding: 15, backgroundColor: '#FFF', borderRadius: 12, elevation: 2, marginBottom: 20 },
  emptyChat: { paddingVertical: 40, alignItems: 'center' },
  emptyChatText: { color: '#999', textAlign: 'center', fontSize: 12 },
  message: { backgroundColor: '#E3F2FD', padding: 10, borderRadius: 8, marginBottom: 10 },
  distressMessage: { backgroundColor: '#FFEBEE', borderLeftWidth: 4, borderLeftColor: '#D32F2F' },
  messageText: { color: '#333', marginBottom: 5 },
  messageTime: { fontSize: 10, color: '#999' },
  inputContainer: { flexDirection: 'row', gap: 10, marginTop: 10 },
  messageInput: { flex: 1, borderWidth: 1, borderColor: '#DDD', borderRadius: 8, paddingHorizontal: 12, paddingVertical: 8 },
  sendBtn: { backgroundColor: '#1976D2', paddingHorizontal: 16, borderRadius: 8, justifyContent: 'center' },
  sendBtnText: { color: '#FFF', fontWeight: 'bold' },
  infoBox: { margin: 15, padding: 15, backgroundColor: '#FFF3E0', borderLeftWidth: 4, borderLeftColor: '#FF9800', borderRadius: 8, marginBottom: 30 },
  infoTitle: { fontWeight: 'bold', color: '#E65100', marginBottom: 8 },
  infoText: { color: '#BF360C', fontSize: 12, lineHeight: 18 },
});
