import { useNavigation } from '@react-navigation/native';
import React, { useCallback } from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function ListScreen() {
  const navigation = useNavigation();
// Hardcoded stations
  const stations = [
    {
      _id: '1',
      name: 'Station A',
      address: '123 Main Street, City',
      availableSlots: 3,
      totalSlots: 5,
    },
    {
      _id: '2',
      name: 'Station B',
      address: '456 Park Avenue, City',
      availableSlots: 1,
      totalSlots: 4,
    },
    {
      _id: '3',
      name: 'Station C',
      address: '789 Market Road, City',
      availableSlots: 0,
      totalSlots: 6,
    },
  ];
  const keyExtractor = useCallback((item: any) => item._id, []);

  const renderItem = useCallback(({ item }: any) => (
<TouchableOpacity
        style={styles.card}
        onPress={() =>
          (navigation as any).navigate(
            'SlotSelection' as never,
            { stationId: item._id } as never
          )
        }
      >
              <Text style={styles.title}>{item.name}</Text>
      <Text style={styles.subtitle}>{item.address}</Text>
      <View style={styles.row}><Text style={styles.meta}>Available</Text><Text style={styles.value}>{item.availableSlots}/{item.totalSlots}</Text></View>
    </TouchableOpacity>
  ), [navigation]);

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>All Stations</Text>
      <FlatList
        data={stations}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 40 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f9fafb' },
  heading: { fontSize: 18, fontWeight: '800', margin: 16 },
  card: { backgroundColor: 'white', marginHorizontal: 16, marginBottom: 12, padding: 16, borderRadius: 12, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 6, shadowOffset: { width: 0, height: 2 }, elevation: 2 },
  title: { fontSize: 16, fontWeight: '700', color: '#111827' },
  subtitle: { color: '#6b7280', marginTop: 4 },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 },
  meta: { color: '#6b7280' },
  value: { color: '#111827', fontWeight: '700' },
});