import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

// Navigation params
type RootStackParamList = {
  Payment: { stationId: string; slotNumber: number; amount: number };
  ChargingSession: { bookingId: string };
};

type PaymentRouteProp = RouteProp<RootStackParamList, 'Payment'>;

export default function PaymentScreen() {
  const navigation = useNavigation<any>();
  const route = useRoute<PaymentRouteProp>();
  const { stationId, slotNumber, amount } = route.params;

  const [loading, setLoading] = useState(false);

  const onPay = async () => {
    try {
      setLoading(true);

      // Simulated API call results
      const userId = 'demo-user';
      console.log('Creating pending booking for', { userId, stationId, slotNumber, amount });

      // Simulated createPending response
      const bookingId = `booking_${Date.now()}`;

      // Simulated Razorpay checkout
      const razorpayOrderId = `order_${Date.now()}`;
      const paymentId = `pay_${Date.now()}`;
      console.log('Marking as paid', { bookingId, razorpayOrderId, paymentId });

      // Simulated start session
      console.log('Starting session for', { bookingId, expectedDurationMins: 60 });

      navigation.navigate('ChargingSession', { bookingId });
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Payment</Text>
      <View style={styles.card}>
        <Text style={styles.rowText}>Station: {stationId}</Text>
        <Text style={styles.rowText}>Slot: {slotNumber}</Text>
        <Text style={styles.amount}>Amount: ₹{amount}</Text>
      </View>
      <TouchableOpacity
        style={[styles.payBtn, loading && styles.payBtnDisabled]}
        disabled={loading}
        onPress={onPay}
      >
        <Text style={styles.payText}>{loading ? 'Processing…' : 'Pay with Razorpay'}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f9fafb' },
  heading: { fontSize: 18, fontWeight: '800', marginBottom: 12 },
  card: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: '#e5e7eb',
  },
  rowText: { color: '#111827' },
  amount: { marginTop: 8, fontWeight: '800' },
  payBtn: {
    marginTop: 16,
    height: 48,
    backgroundColor: '#10b981',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  payBtnDisabled: { opacity: 0.7 },
  payText: { color: 'white', fontWeight: '800' },
});
