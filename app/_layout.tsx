import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack, router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import { useEffect } from 'react';
import * as SplashScreen from 'expo-splash-screen';

import { useColorScheme } from '@/hooks/use-color-scheme';

// ✅ Tahan splash sejak awal
SplashScreen.preventAutoHideAsync().catch(() => {});

export default function RootLayout() {
  const colorScheme = useColorScheme();

  useEffect(() => {
    const prepare = async () => {
      try {
        // ✅ simulasi loading (nanti bisa ganti jadi load font / API)
        await new Promise(resolve => setTimeout(resolve, 2000));
      } finally {
        // ✅ sembunyikan splash
        await SplashScreen.hideAsync();
      }
    };

    prepare();
  }, []);

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="profile" />
        <Stack.Screen name="register" />
        <Stack.Screen name="login" />
        <Stack.Screen name="home" />
      </Stack>

      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
