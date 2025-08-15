import { useNavigation, useRoute } from '@react-navigation/native';
import React, { useEffect, useMemo, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';


export default function ChargingSessionScreen() {
  const navigation = useNavigation();
  const route = useRoute<any>();
  const { bookingId } = route.params || {};

 // Hardcoded active session data
  const active = {
    bookingId: bookingId || 'default123',
    slotNumber: 'A1',
    status: 'Charging',
    startTime: Date.now() - 2 * 60 * 1000, // started 2 mins ago
    amount: 50,
  };

  // No mutation — just simulate completion
  const onComplete = async () => {
    console.log(`Session completed for bookingId: ${bookingId}`);
    navigation.navigate('History' as never);
  };

  const [tick, setTick] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 1000);
    return () => clearInterval(id);
  }, []);

  const elapsed = useMemo(() => {
    if (!active?.startTime) return 0;
    return Math.max(0, Math.floor((Date.now() - active.startTime) / 1000));
  }, [active, tick]);

  if (!active) {
    return <View style={styles.center}><Text>Loading session…</Text></View>;
  }

 

  const mins = Math.floor(elapsed / 60);
  const secs = elapsed % 60;

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Charging Session</Text>
      <View style={styles.card}>
        <Text>Slot: {active.slotNumber}</Text>
        <Text>Status: {active.status}</Text>
        <Text>Elapsed: {String(mins).padStart(2, '0')}:{String(secs).padStart(2, '0')}</Text>
        <Text>Amount: ₹{active.amount}</Text>
      </View>
      <TouchableOpacity style={styles.endBtn} onPress={onComplete}>
        <Text style={styles.endText}>End Session</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  container: { flex: 1, padding: 16, backgroundColor: '#f9fafb' },
  heading: { fontSize: 18, fontWeight: '800', marginBottom: 12 },
  card: { backgroundColor: 'white', padding: 16, borderRadius: 12, gap: 6, borderWidth: StyleSheet.hairlineWidth, borderColor: '#e5e7eb' },
  endBtn: { marginTop: 16, height: 48, backgroundColor: '#ef4444', borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  endText: { color: 'white', fontWeight: '800' },
});