import { router } from 'expo-router'; // Add this import
import { List as ListIcon, MapPin, QrCode } from 'lucide-react-native';
import React, { useMemo } from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function MapScreen() {
  // Hardcoded stations array
  const stations = [
    {
      _id: 'station_1',
      name: 'Downtown EV Station',
      address: '123 Main Street, City Center',
      availableSlots: 4,
      totalSlots: 8,
      occupiedSlots: [2, 4], // slots that are already taken
    },
    {
      _id: 'station_2',
      name: 'Green Energy Hub',
      address: '456 Park Avenue, Near Central Park',
      availableSlots: 4,
      totalSlots: 5,
      occupiedSlots: [2, 4], // slots that are already taken
    },
    {
      _id: 'station_3',
      name: 'Highway Fast Charge',
      address: '789 Highway Road, Exit 22',
      availableSlots: 2,
      totalSlots: 6,
      occupiedSlots: [2, 4], // slots that are already taken
    },
    {
      _id: 'station_4',
      name: 'Mall Charging Point',
      address: 'Mall Road, Basement Parking B2',
      availableSlots: 6,
      totalSlots: 6,
      occupiedSlots: [2, 4], // slots that are already taken
    },
  ];

  const markers = useMemo(
    () =>
      stations.map((s) => ({
        id: s._id,
        name: s.name,
        subtitle: s.address,
      })),
    [stations]
  );

  return (
    <View style={styles.container}>
      <View style={styles.mapPlaceholder}>
        <Text style={styles.mapText}>Map Preview
          {'\n'}(Install native maps later or keep this lightweight view)</Text>
        {markers.slice(0, 5).map((m: any) => (
          <View key={m.id} style={styles.markerRow}>
            <MapPin size={16} color="#2563eb" />
            <Text style={styles.markerText}>{m.name}</Text>
          </View>
        ))}
      </View>

      <View style={styles.listOverlay}>
        <FlatList
          data={stations}
          keyExtractor={(item: any) => item._id}
          renderItem={({ item }: any) => (
            <TouchableOpacity
              style={styles.card}
              onPress={() => router.push('/slot-selection')}
            >
              <Text style={styles.title}>{item.name}</Text>
              <Text style={styles.subtitle}>{item.address}</Text>
              <Text style={styles.meta}>Slots: {item.availableSlots}/{item.totalSlots}</Text>
            </TouchableOpacity>
          )}
          ListHeaderComponent={<Text style={styles.heading}>Nearby Stations</Text>}
        />
      </View>

      <View style={styles.fabRow}>
        <TouchableOpacity style={styles.fab} onPress={() => router.push('/qr-scanner')}>
          <QrCode color="white" />
          <Text style={styles.fabText}>Scan QR</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.fabSecondary, { marginTop: 12 }]} onPress={() => router.push('/list')}>
          <ListIcon color="#111827" />
          <Text style={styles.fabSecondaryText}>Open List</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  mapPlaceholder: {
    height: 240,
    backgroundColor: '#e5e7eb',
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: '#d1d5db',
  },
  mapText: { color: '#374151', textAlign: 'center' },
  markerRow: { flexDirection: 'row', alignItems: 'center', marginTop: 8 },
  markerText: { color: '#111827', fontWeight: '600', marginLeft: 8 },
  listOverlay: { flex: 1 },
  heading: { fontSize: 16, fontWeight: '700', marginHorizontal: 16, marginTop: 12, marginBottom: 8 },
  card: {
    backgroundColor: 'white',
    marginHorizontal: 16,
    marginVertical: 8,
    padding: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  title: { fontSize: 16, fontWeight: '700', color: '#111827' },
  subtitle: { color: '#6b7280', marginTop: 4 },
  meta: { color: '#111827', marginTop: 8, fontWeight: '600' },
  fabRow: { position: 'absolute', right: 16, bottom: 20, alignItems: 'flex-end' },
  fab: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#2563eb', paddingHorizontal: 14, paddingVertical: 12, borderRadius: 9999 },
  fabText: { color: 'white', fontWeight: '700', marginLeft: 8 },
  fabSecondary: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'white', paddingHorizontal: 12, paddingVertical: 10, borderRadius: 9999, borderWidth: StyleSheet.hairlineWidth, borderColor: '#e5e7eb' },
  fabSecondaryText: { color: '#111827', fontWeight: '700', marginLeft: 8 },
});