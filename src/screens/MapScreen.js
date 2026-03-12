import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';

  const SHELTERS = [
  { id: '1', name: 'Kapit Civic Centre', dist: '0.8km', status: 'Available' },
  { id: '2', name: 'SK Kapit (Emergency Hall)', dist: '1.5km', status: 'Full' },
  { id: '3', name: 'Batu Kawa Sports Complex', dist: '5.2km', status: 'Available' },
];

export default function MapScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <View style={styles.mapMock}>
        <Text style={{color: '#FFF', fontSize: 20}}>🗺️ MAP VISUALIZATION</Text>
        <Text style={{color: '#B2DFDB'}}>(Offline Satellite View Loaded)</Text>
      </View>
      
      <View style={styles.listArea}>
        <Text style={styles.listTitle}>Nearest Shelters</Text>
        <FlatList
          data={SHELTERS}
          keyExtractor={item => item.id}
          renderItem={({item}) => (
            <View style={styles.shelterCard}>
              <View>
                <Text style={styles.shelterName}>{item.name}</Text>
                <Text style={styles.shelterDist}>{item.dist}</Text>
              </View>
              <Text style={[styles.status, {color: item.status === 'Full' ? '#FF5252' : '#4CAF50'}]}>
                {item.status}
              </Text>
            </View>
          )}
        />
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Text style={{color: '#FFF', fontWeight: 'bold'}}>Back to Control Center</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF' },
  mapMock: { height: '40%', backgroundColor: '#263238', justifyContent: 'center', alignItems: 'center' },
  listArea: { flex: 1, padding: 20, marginTop: -20, backgroundColor: '#FFF', borderTopLeftRadius: 30, borderTopRightRadius: 30 },
  listTitle: { fontSize: 20, fontWeight: 'bold', marginBottom: 15 },
  shelterCard: { flexDirection: 'row', justifyContent: 'space-between', padding: 15, backgroundColor: '#F9F9F9', borderRadius: 10, marginBottom: 10 },
  shelterName: { fontWeight: 'bold', fontSize: 16 },
  shelterDist: { color: '#666' },
  status: { fontWeight: 'bold' },
  backBtn: { backgroundColor: '#004D40', padding: 15, borderRadius: 10, alignItems: 'center', marginTop: 10 }
});