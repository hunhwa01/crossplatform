
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';

import { AnimatedSplashOverlay } from '@/components/animated-icon';
import { QuizProvider } from '@/context/QuizContext';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  return (
    <QuizProvider>
      <>
        <AnimatedSplashOverlay />
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="problem2" />
          <Stack.Screen name="result" />
        </Stack>
      </>
    </QuizProvider>
  );
}
