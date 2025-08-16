import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name='index' options={{ title: 'Hello-G' }} />
      <Stack.Screen name='charging-session' options={{ title: 'Charging Session' }} />
      <Stack.Screen name='history' options={{ title: 'History' }} />
      {/* Add other screens as needed */}
    </Stack>
  );
}
