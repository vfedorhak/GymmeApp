import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/useColorScheme';

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const [loaded] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
    SFProRoundedBold: require('../assets/fonts/SF-Pro-Rounded-Bold.otf'),
    SFProRoundedMedium: require('../assets/fonts/SF-Pro-Rounded-Medium.otf'),
    SFProRoundedRegular: require('../assets/fonts/SF-Pro-Rounded-Regular.otf'),
    SFProRoundedSemibold: require('../assets/fonts/SF-Pro-Rounded-Semibold.otf'),
    SFProRoundedThin: require('../assets/fonts/SF-Pro-Rounded-Thin.otf'),
    SFProRoundedUltralight: require('../assets/fonts/SF-Pro-Rounded-Ultralight.otf'),
    SFProRoundedHeavy: require('../assets/fonts/SF-Pro-Rounded-Heavy.otf')
  });

  if (!loaded) {
    // Async font loading only occurs in development.
    return null;
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
        <Stack>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="Auth" options={{ headerShown: false }} />
          <Stack.Screen name="WelcomeScreen" options={{ headerShown: false }} />
          <Stack.Screen name="Gender" options={{ headerShown: false }} />
          <Stack.Screen name="BirthDate" options={{ headerShown: false }} />
          <Stack.Screen name="Height" options={{ headerShown: false }} />
          <Stack.Screen name="Weight" options={{ headerShown: false }} />
          <Stack.Screen name="Achievement" options={{ headerShown: false }} />
          <Stack.Screen name="TargetWeight" options={{ headerShown: false }} />
          <Stack.Screen name="Information" options={{ headerShown: false }} />
          <Stack.Screen name="AddDish" options={{ headerShown: false }} />
          <Stack.Screen name="+not-found" />
        </Stack>
        <StatusBar style="auto" />
      </ThemeProvider>
    </GestureHandlerRootView>
  );
}
