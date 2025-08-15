import { useNavigation } from '@react-navigation/native';
import React, { useCallback } from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

type Booking = {
  _id: string;
  status: 'completed' | 'active' | 'pending' | 'cancelled';
  slotNumber: string;
  amount: number;
  startTime?: number | null;
  endTime?: number | null;
};

const mockHistory: Booking[] = [
  {
    _id: 'b1',
    status: 'completed',
    slotNumber: 'A1',
    amount: 75,
    startTime: Date.now() - 60 * 60 * 1000,
    endTime: Date.now() - 30 * 60 * 1000,
  },
  {
    _id: 'b2',
    status: 'active',
    slotNumber: 'B3',
    amount: 20,
    startTime: Date.now() - 5 * 60 * 1000,
    endTime: null,
  },
  {
    _id: 'b3',
    status: 'pending',
    slotNumber: 'C1',
    amount: 0,
    startTime: null,
    endTime: null,
  },
];
const getStatusColor = (status: Booking['status']) => {
  if (status === 'completed') return '#16a34a';
  if (status === 'active') return '#2563eb';
  if (status === 'pending') return '#d97706';
  return '#ef4444'; // cancelled/other
};
export default function HistoryScreen() {
  const navigation = useNavigation();
  const userId = 'demo-user';
  const history = mockHistory;

  const keyExtractor = useCallback((item: any) => item._id, []);

  const renderItem = useCallback(({ item }: any) => {
    const start = item.startTime ? new Date(item.startTime).toLocaleString() : '—';
    const end = item.endTime ? new Date(item.endTime).toLocaleString() : '—';
    return (
<TouchableOpacity
        style={styles.card}
        onPress={() =>
          (navigation as any).navigate('ChargingSessionFromHistory', { bookingId: item._id })

        }
      >        <View style={styles.rowBetween}>
 <Text style={[styles.statusText, { color: getStatusColor(item.status) }]}>
            {item.status.toUpperCase()}
          </Text>        <Text style={styles.amount}>₹{item.amount}</Text></View>
        <Text style={styles.sub}>Slot {item.slotNumber}</Text>
        <Text style={styles.date}>Start: {start}</Text>
        <Text style={styles.date}>End: {end}</Text>
      </TouchableOpacity>
    );
  }, [navigation]);

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>History</Text>
      <FlatList data={history} keyExtractor={keyExtractor} renderItem={renderItem} contentContainerStyle={{ paddingBottom: 24 }} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f9fafb' },
  heading: { fontSize: 18, fontWeight: '800', margin: 16 },
  card: {
    backgroundColor: 'white',
    marginHorizontal: 16,
    marginBottom: 12,
    padding: 16,
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: '#e5e7eb',
  },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between' },
  // base text style (no function here)
  statusText: { fontWeight: '800' },
  sub: { color: '#6b7280', marginTop: 4 },
  date: { color: '#374151', marginTop: 2 },
  amount: { fontWeight: '800', color: '#111827' },
});