import React, { useState } from 'react';
import { StyleSheet, Switch, Text, View } from 'react-native';

export default function SettingsScreen() {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Settings</Text>
      <View style={styles.row}><Text style={styles.label}>Notifications</Text><Switch value={notifications} onValueChange={setNotifications} /></View>
      <View style={styles.row}><Text style={styles.label}>Dark Mode</Text><Switch value={darkMode} onValueChange={setDarkMode} /></View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f9fafb' },
  heading: { fontSize: 18, fontWeight: '800', marginBottom: 12 },
  row: { backgroundColor: 'white', padding: 16, borderRadius: 12, marginBottom: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderWidth: StyleSheet.hairlineWidth, borderColor: '#e5e7eb' },
  label: { color: '#111827', fontWeight: '600' },
});