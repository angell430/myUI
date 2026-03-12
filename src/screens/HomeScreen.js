import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

export default function HomeScreen({ navigation }) {
  return (
    <ScrollView style={styles.container}>
      {/* Top Header - Deep Forest Green Theme */}
      <LinearGradient colors={['#004D40', '#00796B']} style={styles.header}>
        <Image source={require('../assets/logo.png')} style={styles.logoImage} />
        <Text style={styles.title}>HORNBILL</Text>
        <View style={styles.statusBadge}>
          <Text style={styles.statusText}>● OFFLINE MODE ACTIVE</Text>
        </View>
      </LinearGradient>

      <View style={styles.content}>
        <Text style={styles.sectionTitle}>Emergency Services</Text>
        
        {/* QUICK EMERGENCY MODE - High Priority */}
        <TouchableOpacity 
          style={[styles.mainCard, {backgroundColor: '#D32F2F'}]} 
          onPress={() => navigation.navigate('Emergency')}
        >
          <View style={[styles.iconCircle, {backgroundColor: 'rgba(255,255,255,0.3)'}]}>
            <Text style={{fontSize: 30}}>🚨</Text>
          </View>
          <View>
            <Text style={styles.cardTitle}>Disaster Alert Mode</Text>
            <Text style={styles.cardDesc}>Report hazards & receive rescue coordination</Text>
          </View>
        </TouchableOpacity>

        {/* OFFLINE P2P - Your Selling Point */}
        <TouchableOpacity 
          style={[styles.mainCard, {backgroundColor: '#0277BD'}]} 
          onPress={() => navigation.navigate('OfflineP2P')}
        >
          <View style={[styles.iconCircle, {backgroundColor: 'rgba(255,255,255,0.3)'}]}>
            <Text style={{fontSize: 30}}>📡</Text>
          </View>
          <View>
            <Text style={styles.cardTitle}>Offline P2P Network</Text>
            <Text style={styles.cardDesc}>Bluetooth emergency relay • No internet needed</Text>
          </View>
        </TouchableOpacity>
        
        {/* AI Assistant Card */}
        <TouchableOpacity style={styles.mainCard} onPress={() => navigation.navigate('AI')}>
          <View style={styles.iconCircle}><Text style={{fontSize: 30}}>🤖</Text></View>
          <View>
            <Text style={styles.cardTitle}>Pongo AI Assistant</Text>
            <Text style={styles.cardDesc}>Emergency advice & Translation</Text>
          </View>
        </TouchableOpacity>

        {/* Survival Map Card */}
        <TouchableOpacity style={[styles.mainCard, {backgroundColor: '#E0F2F1'}]} onPress={() => navigation.navigate('Map')}>
          <View style={[styles.iconCircle, {backgroundColor: '#FFF'}]}><Text style={{fontSize: 30}}>🗺️</Text></View>
          <View>
            <Text style={[styles.cardTitle, {color: '#004D40'}]}>Survival Map</Text>
            <Text style={styles.cardDesc}>Nearest shelters & Safe zones</Text>
          </View>
        </TouchableOpacity>

        {/* Life Vault Card - Your core differentiator */}
        <TouchableOpacity 
          style={[styles.mainCard, {backgroundColor: '#1976D2'}]} 
          onPress={() => navigation.navigate('Vault')}
        >
          <View style={[styles.iconCircle, {backgroundColor: 'rgba(255,255,255,0.3)'}]}>
            <Text style={{fontSize: 30}}>🛡️</Text>
          </View>
          <View>
            <Text style={styles.cardTitle}>Life Vault</Text>
            <Text style={styles.cardDesc}>IC Backup & Family Health</Text>
          </View>
        </TouchableOpacity>

        {/* Mesh Settings Card */}
        <TouchableOpacity 
          style={[styles.mainCard, {backgroundColor: '#455A64'}]} 
          onPress={() => navigation.navigate('Settings')}
        >
          <View style={[styles.iconCircle, {backgroundColor: 'rgba(255,255,255,0.2)'}]}>
            <Text style={{fontSize: 30}}>⚙️</Text>
          </View>
          <View>
            <Text style={styles.cardTitle}>System Settings</Text>
            <Text style={styles.cardDesc}>Mesh Relay & Power Saving</Text>
          </View>
        </TouchableOpacity>

        {/* Real-time Location Info Box */}
        <View style={styles.infoBox}>
          <Text style={styles.infoTitle}>Current Location: Kapit, Sarawak (Zone A)</Text>
          <Text style={styles.infoText}>Nearest Safe Zone: Kapit Civic Centre (0.8km)</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5' },
  header: { padding: 40, alignItems: 'center', borderBottomRightRadius: 40 },
  logoImage: { width: 80, height: 80, marginBottom: 10, resizeMode: 'contain' },
  title: { color: '#FFF', fontSize: 28, fontWeight: 'bold', letterSpacing: 3 },
  statusBadge: { backgroundColor: 'rgba(255,255,255,0.2)', paddingHorizontal: 12, paddingVertical: 4, borderRadius: 20, marginTop: 10 },
  statusText: { color: '#B2DFDB', fontSize: 10, fontWeight: 'bold' },
  content: { padding: 20 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#333', marginBottom: 15 },
  mainCard: { backgroundColor: '#004D40', padding: 20, borderRadius: 20, flexDirection: 'row', alignItems: 'center', marginBottom: 15, elevation: 4 },
  iconCircle: { width: 60, height: 60, backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 30, justifyContent: 'center', alignItems: 'center', marginRight: 15 },
  cardTitle: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  cardDesc: { color: '#B2DFDB', fontSize: 12 },
  infoBox: { padding: 20, backgroundColor: '#FFF', borderRadius: 15, borderLeftWidth: 5, borderLeftColor: '#FFD600' },
  infoTitle: { fontWeight: 'bold', color: '#333' },
  infoText: { color: '#666', fontSize: 13, marginTop: 5 }
});