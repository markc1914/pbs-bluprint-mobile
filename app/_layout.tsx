import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Colors } from '../src/constants/theme';
import { SettingsProvider } from '../src/contexts/SettingsContext';

export default function RootLayout() {
  return (
    <SettingsProvider>
      <StatusBar style="light" backgroundColor={Colors.royalBlue} />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: Colors.pureWhite },
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      </Stack>
    </SettingsProvider>
  );
}
