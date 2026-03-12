import React, { useState } from 'react';
import { View, Text, StyleSheet, Switch, TouchableOpacity, ScrollView } from 'react-native';

export default function SettingsScreen({ navigation }) {
  const [isBluetoothActive, setIsBluetoothActive] = useState(true);
  const [isRelayMode, setIsRelayMode] = useState(true);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Mesh Settings</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionLabel}>Communication</Text>
        <View style={styles.settingRow}>
          <Text style={styles.settingText}>Bluetooth Relay Node</Text>
          <Switch 
            value={isBluetoothActive} 
            onValueChange={setIsBluetoothActive}
            trackColor={{ false: "#767577", true: "#004D40" }}
          />
        </View>
        <Text style={styles.hint}>允许设备通过蓝牙接收并转发他人的位置信号。</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionLabel}>Data Bridge (数据接力)</Text>
        <View style={styles.settingRow}>
          <Text style={styles.settingText}>Auto-upload on Wi-Fi</Text>
          <Switch 
            value={isRelayMode} 
            onValueChange={setIsRelayMode}
            trackColor={{ false: "#767577", true: "#004D40" }}
          />
        </View>
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>Pending Relay Packets: 3</Text>
        <Text style={styles.infoDetail}>已存储来自区域 [Batu Pahat-04] 的 3 个加密位置包，等待网络连接以同步至救援中心。</Text>
      </View>

      <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
        <Text style={styles.backBtnText}>返回控制台</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5' },
  header: { padding: 40, backgroundColor: '#004D40', borderBottomLeftRadius: 20, borderBottomRightRadius: 20 },
  headerTitle: { color: '#FFF', fontSize: 24, fontWeight: 'bold' },
  section: { padding: 20, backgroundColor: '#FFF', marginTop: 10 },
  sectionLabel: { color: '#004D40', fontWeight: 'bold', marginBottom: 10, fontSize: 12 },
  settingRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 10 },
  settingText: { fontSize: 16, color: '#333' },
  hint: { fontSize: 12, color: '#999', marginTop: 5 },
  infoCard: { margin: 20, padding: 20, backgroundColor: '#E0F2F1', borderRadius: 15, borderStyle: 'dashed', borderWidth: 1, borderColor: '#004D40' },
  infoTitle: { fontWeight: 'bold', color: '#004D40', marginBottom: 5 },
  infoDetail: { fontSize: 13, color: '#00695C', lineHeight: 18 },
  backBtn: { margin: 20, padding: 15, backgroundColor: '#004D40', borderRadius: 10, alignItems: 'center' },
  backBtnText: { color: '#FFF', fontWeight: 'bold' }
});