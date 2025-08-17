import { Camera } from 'expo-camera';
import { router } from 'expo-router'; // Add this import

import React, { useCallback, useEffect, useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

type BarCodeResult = { type: string; data: string };

export default function QRScannerScreen() {
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [manualCode, setManualCode] = useState('');
  const [scanned, setScanned] = useState(false);

  useEffect(() => {
    (async () => {
      const { status } = await Camera.requestCameraPermissionsAsync();
      setHasPermission(status === 'granted');
    })();
  }, []);

  const parseStationId = (data: string) => {
    const idx = data.indexOf('stationId=');
    if (idx !== -1) {
      const sub = data.slice(idx + 'stationId='.length);
      const amp = sub.indexOf('&');
      return (amp !== -1 ? sub.slice(0, amp) : sub).trim();
    }
    return data.trim();
  };

  const handleBarCodeScanned = useCallback(
    ({ data }: BarCodeResult) => {
      if (scanned) return;
      setScanned(true);
      const stationId = parseStationId(data);
      router.push({
            pathname: '/slot-selection',
            params: { stationId: stationId }
          });
    },
    [scanned]
  );

  const onSubmitManual = () => {
    if (!manualCode) return;
    router.push({
            pathname: '/slot-selection',
            params: { stationId: manualCode.trim() }
          });
  };

  if (hasPermission === null) {
    return (
      <View style={styles.center}>
        <Text>Requesting camera permission…</Text>
      </View>
    );
  }

  if (hasPermission === false) {
    return (
      <View style={styles.container}>
        <Text style={styles.info}>Camera permission denied. Enter code manually:</Text>
        <View style={styles.row}>
          <TextInput
            placeholder="Enter station code"
            value={manualCode}
            onChangeText={setManualCode}
            style={[styles.input, { marginRight: 8 }]}
          />
          <TouchableOpacity style={styles.btn} onPress={onSubmitManual}>
            <Text style={styles.btnText}>Continue</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.cameraWrap}>
        <Camera
          style={StyleSheet.absoluteFill}
          type="back" // use string literal instead of CameraType.back
          onBarCodeScanned={handleBarCodeScanned}
        >
          <View style={styles.overlay} />
        </Camera>
      </View>

      {scanned && (
        <TouchableOpacity
          style={[styles.btn, { alignSelf: 'center', marginTop: 16 }]}
          onPress={() => setScanned(false)}
        >
          <Text style={styles.btnText}>Scan Again</Text>
        </TouchableOpacity>
      )}

      <View style={{ marginTop: 16 }}>
        <Text style={styles.info}>Or enter station code manually</Text>
        <View style={styles.row}>
          <TextInput
            placeholder="Enter station code"
            value={manualCode}
            onChangeText={setManualCode}
            style={[styles.input, { marginRight: 8 }]}
          />
          <TouchableOpacity style={styles.btn} onPress={onSubmitManual}>
            <Text style={styles.btnText}>Continue</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  container: { flex: 1, padding: 16 },
  info: { color: '#374151', marginBottom: 8, textAlign: 'center' },
  cameraWrap: { height: 360, borderRadius: 12, overflow: 'hidden', backgroundColor: '#000' },
  overlay: { flex: 1, borderColor: 'rgba(255,255,255,0.6)', borderWidth: 2, margin: 24, borderRadius: 12 },
  row: { flexDirection: 'row', alignItems: 'center' },
  input: {
    flex: 1,
    backgroundColor: 'white',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: '#e5e7eb',
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 44,
  },
  btn: {
    backgroundColor: '#2563eb',
    paddingHorizontal: 16,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
  },
  btnText: { color: 'white', fontWeight: '700' },
});
