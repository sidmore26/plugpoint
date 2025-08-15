import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function ProfileScreen() {
  const navigation = useNavigation();
  const user = { name: 'Demo User', phone: '+91 90000 00000' };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Profile</Text>
      <View style={styles.card}>
        <Text style={styles.name}>{user.name}</Text>
        <Text style={styles.sub}>{user.phone}</Text>
      </View>
      <TouchableOpacity style={styles.rowBtn} onPress={() => navigation.navigate('Settings' as never)}>
        <Text style={styles.rowText}>Settings</Text>
      </TouchableOpacity>
      <TouchableOpacity style={[styles.rowBtn, { marginTop: 12 }]} onPress={() => navigation.navigate('History' as never)}>
        <Text style={styles.rowText}>View Sessions</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f9fafb' },
  heading: { fontSize: 18, fontWeight: '800', marginBottom: 12 },
  card: { backgroundColor: 'white', padding: 16, borderRadius: 12, gap: 4, borderWidth: StyleSheet.hairlineWidth, borderColor: '#e5e7eb' },
  name: { fontSize: 16, fontWeight: '800', color: '#111827' },
  sub: { color: '#6b7280' },
  rowBtn: { marginTop: 16, backgroundColor: 'white', padding: 16, borderRadius: 12, borderWidth: StyleSheet.hairlineWidth, borderColor: '#e5e7eb' },
  rowText: { fontWeight: '700', color: '#111827' },
});