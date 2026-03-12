import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

export default function EmergencyScreen({ navigation }) {
  const [isProcessing, setIsProcessing] = useState(false);
  const [captured, setCaptured] = useState(false);

  const handleCapture = () => {
    setIsProcessing(true);
    // Simulate AI Processing time
    setTimeout(() => {
      setIsProcessing(false);
      setCaptured(true);
      Alert.alert(
        "AI Analysis Complete",
        "Pongo AI detected: [3 People, Rising Water, Level 2]. Message converted to 48-byte packet for Bluetooth relay.",
        [{ text: "Send via Mesh", onPress: () => navigation.navigate('Home') }]
      );
    }, 2000);
  };

  return (
    <View style={styles.container}>
      {/* Camera Viewfinder Simulation */}
      <View style={styles.viewfinder}>
        {!captured ? (
          <View style={styles.overlay}>
            <View style={styles.scanLine} />
            <Text style={styles.scanText}>AI VISION ACTIVE: SCANNING FOR HAZARDS...</Text>
          </View>
        ) : (
          <Text style={styles.successText}>ANALYSIS STORED</Text>
        )}
      </View>

      <View style={styles.controls}>
        <Text style={styles.instruction}>Point camera at your surroundings or family</Text>
        
        <TouchableOpacity 
          style={styles.captureBtn} 
          onPress={handleCapture}
          disabled={isProcessing}
        >
          <View style={styles.innerBtn}>
            {isProcessing && <Text style={styles.loadingText}>AI processing...</Text>}
          </View>
        </TouchableOpacity>

        <View style={styles.modeSwitch}>
          <Text style={styles.modeTextActive}>PHOTO</Text>
          <Text style={styles.modeText}>VIDEO</Text>
        </View>

        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.cancelText}>CANCEL</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  viewfinder: { flex: 1, justifyContent: 'center', alignItems: 'center', borderBottomWidth: 2, borderColor: '#333' },
  overlay: { width: '80%', height: '60%', borderWidth: 2, borderColor: '#00FF00', borderStyle: 'dashed', justifyContent: 'center', alignItems: 'center' },
  scanLine: { width: '100%', height: 2, backgroundColor: '#00FF00', position: 'absolute', top: '50%' },
  scanText: { color: '#00FF00', fontSize: 10, marginTop: 150, fontWeight: 'bold' },
  controls: { height: 250, padding: 30, alignItems: 'center', justifyContent: 'space-between' },
  instruction: { color: '#AAA', fontSize: 14, textAlign: 'center' },
  captureBtn: { width: 80, height: 80, borderRadius: 40, borderWidth: 4, borderColor: '#FFF', justifyContent: 'center', alignItems: 'center' },
  innerBtn: { width: 60, height: 60, borderRadius: 30, backgroundColor: '#FF5252' },
  loadingText: { color: '#FFF', fontSize: 8, textAlign: 'center' },
  modeSwitch: { flexDirection: 'row', gap: 20 },
  modeTextActive: { color: '#FFD600', fontWeight: 'bold' },
  modeText: { color: '#666' },
  cancelText: { color: '#FFF', marginTop: 10 },
  successText: { color: '#00FF00', fontSize: 20, fontWeight: 'bold' }
});