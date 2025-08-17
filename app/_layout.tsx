import { Stack } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { SafeAreaProvider } from "react-native-safe-area-context";
import { Toaster } from 'sonner-native';

export default function RootLayout() {
  return (
    <View style={{ flex: 1, backgroundColor: '#ffffff' }}>
      <SafeAreaProvider style={styles.container}>
        <Toaster />
        <Stack
          screenOptions={{
            headerShown: false // Matches your original setup
          }}
        >
          <Stack.Screen name='index' options={{ title: 'Home' }} />
          <Stack.Screen name='ma p' options={{ title: 'Map' }} />
          <Stack.Screen name='charging-session' options={{ title: 'Charging Session' }} />
          <Stack.Screen name='history' options={{ title: 'History' }} />
          <Stack.Screen name='list' options={{ title: 'List' }} />
          <Stack.Screen name='payment' options={{ title: 'Payment' }} />
          <Stack.Screen name='profile' options={{ title: 'Profile' }} />
          <Stack.Screen name='qr-scanner' options={{ title: 'QR Scanner' }} />
          <Stack.Screen name='settings' options={{ title: 'Settings' }} />
          <Stack.Screen name='slot-selection' options={{ title: 'Slot Selection' }} />
        </Stack>
      </SafeAreaProvider>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    userSelect: "none"
  }
});