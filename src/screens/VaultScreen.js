import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

export default function VaultScreen({ navigation }) {
  return (
    <ScrollView style={styles.container}>
      {/* Header Section */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Digital Life Vault</Text>
        <Text style={styles.headerSub}>Encrypted Offline Identity & Medical Profile</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionLabel}>IDENTIFICATION (MYKAD BACKUP)</Text>
        
        {/* Professional MyKad Style Card */}
        <LinearGradient colors={['#1976D2', '#1565C0']} style={styles.icCard}>
          <View style={styles.icTop}>
            <Text style={styles.malaysiaText}>MALAYSIA</Text>
            <View style={styles.chip}></View>
          </View>
          
          <View style={styles.icBody}>
            <View style={styles.photoPlaceholder}>
              <Text style={{fontSize: 30}}>👤</Text>
            </View>
            <View style={styles.icDetails}>
              <Text style={styles.icNumber}>060123 - XX - XXXX</Text>
              <Text style={styles.icName}>ETHAN TAN [HORN-VERIFIED]</Text>
              <Text style={styles.icAddress}>ZONE: SARAWAK-KAPIT-A04</Text>
            </View>
          </View>
          <Text style={styles.icFooter}>IDENTITY CARD</Text>
        </LinearGradient>
      </View>

      {/* Critical Medical Info (For Rescuers) */}
      <View style={styles.section}>
        <Text style={styles.sectionLabel}>CRITICAL MEDICAL RECORDS</Text>
        <View style={styles.medicalGrid}>
          <View style={styles.medItem}>
            <Text style={styles.medLabel}>Blood Group</Text>
            <Text style={styles.medValue}>O+</Text>
          </View>
          <View style={styles.medItem}>
            <Text style={styles.medLabel}>Allergies</Text>
            <Text style={styles.medValue}>None</Text>
          </View>
          <View style={styles.medItem}>
            <Text style={styles.medLabel}>Conditions</Text>
            <Text style={styles.medValue}>Healthy</Text>
          </View>
        </View>
      </View>

      {/* Emergency Contacts Section */}
      <View style={styles.section}>
        <Text style={styles.sectionLabel}>LINKED EMERGENCY CONTACTS</Text>
        <View style={styles.memberCard}>
          <View>
            <Text style={styles.memberName}>Contact: Sister</Text>
            <Text style={styles.memberStatus}>Current Status: SAFE ZONE</Text>
          </View>
          <View style={styles.verifiedBadge}>
            <Text style={styles.verifiedText}>SYNCED</Text>
          </View>
        </View>
      </View>

      {/* Survival Features */}
      <View style={styles.section}>
        <Text style={styles.sectionLabel}>SURVIVAL BROADCAST</Text>
        <View style={styles.featureBox}>
          <Text style={styles.featureTitle}>📢 Acoustic Beacon</Text>
          <Text style={styles.featureDesc}>Plays distress audio in English/Malay/Iban loops.</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
        <Text style={styles.backBtnText}>BACK TO COMMAND CENTER</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA' },
  header: { padding: 40, backgroundColor: '#004D40', borderBottomLeftRadius: 30 },
  headerTitle: { color: '#FFF', fontSize: 26, fontWeight: 'bold' },
  headerSub: { color: '#B2DFDB', fontSize: 13, marginTop: 5 },
  section: { padding: 20 },
  sectionLabel: { color: '#004D40', fontWeight: 'bold', fontSize: 12, marginBottom: 12, letterSpacing: 1.5 },
  icCard: { padding: 20, borderRadius: 15, elevation: 8, height: 200, justifyContent: 'space-between' },
  icTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  malaysiaText: { color: '#FFF', fontWeight: 'bold', fontSize: 14 },
  chip: { width: 42, height: 32, backgroundColor: '#FFD600', borderRadius: 5, opacity: 0.9 },
  icBody: { flexDirection: 'row', alignItems: 'center' },
  photoPlaceholder: { width: 70, height: 90, backgroundColor: 'rgba(255,255,255,0.25)', borderRadius: 5, justifyContent: 'center', alignItems: 'center', marginRight: 15 },
  icDetails: { flex: 1 },
  icNumber: { color: '#FFF', fontSize: 17, fontWeight: 'bold', letterSpacing: 1 },
  icName: { color: '#FFF', fontSize: 13, marginTop: 5, fontWeight: '600' },
  icAddress: { color: '#FFF', fontSize: 10, marginTop: 2, opacity: 0.8 },
  icFooter: { color: '#FFF', fontSize: 10, textAlign: 'right', fontWeight: '700', opacity: 0.6 },
  medicalGrid: { flexDirection: 'row', justifyContent: 'space-between' },
  medItem: { backgroundColor: '#FFF', padding: 15, borderRadius: 12, width: '31%', alignItems: 'center', elevation: 2 },
  medLabel: { fontSize: 10, color: '#999', marginBottom: 5, textTransform: 'uppercase' },
  medValue: { fontSize: 15, fontWeight: 'bold', color: '#D32F2F' },
  memberCard: { backgroundColor: '#FFF', padding: 15, borderRadius: 12, borderLeftWidth: 4, borderLeftColor: '#004D40', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  memberName: { fontWeight: 'bold', color: '#333', fontSize: 15 },
  memberStatus: { fontSize: 12, color: '#4CAF50', marginTop: 3, fontWeight: '600' },
  verifiedBadge: { backgroundColor: '#E0F2F1', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 5 },
  verifiedText: { color: '#004D40', fontSize: 10, fontWeight: 'bold' },
  featureBox: { backgroundColor: '#FFF', padding: 15, borderRadius: 12, borderStyle: 'dashed', borderWidth: 1, borderColor: '#004D40' },
  featureTitle: { fontWeight: 'bold', fontSize: 14, color: '#333' },
  featureDesc: { fontSize: 12, color: '#666', marginTop: 4 },
  backBtn: { margin: 20, padding: 18, backgroundColor: '#004D40', borderRadius: 15, alignItems: 'center' },
  backBtnText: { color: '#FFF', fontWeight: 'bold', letterSpacing: 1 }
});