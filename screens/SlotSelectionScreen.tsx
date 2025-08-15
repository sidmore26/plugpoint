import { useNavigation, useRoute } from '@react-navigation/native';
import React, { useMemo, useState } from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function SlotSelectionScreen() {
  const navigation = useNavigation();
  const route = useRoute<any>();
  const { stationId } = route.params || {};
const station = {
  _id: 'station_1',
  name: 'Downtown EV Station',
  address: '123 Main Street, City Center',
  availableSlots: 4,
  totalSlots: 6,
  occupiedSlots: [2, 4], // slots that are already taken
};
  const [selected, setSelected] = useState<number | null>(null);

  const slots = useMemo(() => {
    if (!station) return [] as Array<{ n: number; available: boolean }>;
    const occupied = new Set<number>(station.occupiedSlots);
    return Array.from({ length: station.totalSlots }, (_, i) => {
      const n = i + 1;
      return { n, available: !occupied.has(n) };
    });
  }, [station]);

  if (!station) {
    return <View style={styles.center}><Text>Loading station…</Text></View>;
  }

  const onContinue = () => {
    if (!selected) return;
    (navigation as any).navigate('Payment' as never, {
      stationId,
      slotNumber: selected,
      amount: 50, // flat rate demo
    } as never);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>{station.name}</Text>
      <Text style={styles.sub}>{station.address}</Text>
      <Text style={styles.meta}>Available: {station.availableSlots}/{station.totalSlots}</Text>
      <FlatList
        data={slots}
        keyExtractor={(i) => String(i.n)}
        numColumns={4}
        columnWrapperStyle={{ gap: 8, paddingHorizontal: 16 }}
        contentContainerStyle={{ paddingVertical: 12, gap: 8 }}
        renderItem={({ item }) => {
          const isSelected = selected === item.n;
          return (
            <TouchableOpacity
              onPress={() => item.available && setSelected(item.n)}
              style={[styles.slot, !item.available && styles.slotDisabled, isSelected && styles.slotSelected]}
            >
              <Text style={[styles.slotText, !item.available && styles.slotTextDisabled, isSelected && styles.slotTextSelected]}>{item.n}</Text>
            </TouchableOpacity>
          );
        }}
      />

      <TouchableOpacity disabled={!selected} style={[styles.cta, !selected && styles.ctaDisabled]} onPress={onContinue}>
        <Text style={styles.ctaText}>{selected ? `Continue with slot #${selected}` : 'Select a slot'}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  container: { flex: 1, backgroundColor: '#f9fafb' },
  heading: { fontSize: 18, fontWeight: '800', marginHorizontal: 16, marginTop: 16 },
  sub: { color: '#6b7280', marginHorizontal: 16, marginTop: 4 },
  meta: { color: '#111827', marginHorizontal: 16, marginTop: 8, fontWeight: '600' },
  slot: { flex: 1, marginVertical: 4, height: 56, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: 'white', borderWidth: StyleSheet.hairlineWidth, borderColor: '#e5e7eb' },
  slotDisabled: { backgroundColor: '#f3f4f6' },
  slotSelected: { backgroundColor: '#2563eb', borderColor: '#1d4ed8' },
  slotText: { fontWeight: '700', color: '#111827' },
  slotTextDisabled: { color: '#9ca3af' },
  slotTextSelected: { color: 'white' },
  cta: { margin: 16, height: 48, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: '#2563eb' },
  ctaDisabled: { backgroundColor: '#93c5fd' },
  ctaText: { color: 'white', fontWeight: '800' },
});