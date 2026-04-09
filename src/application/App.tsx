import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { useFonts } from 'expo-font';
import { Roboto_500Medium, Roboto_700Bold, Roboto_800ExtraBold } from '@expo-google-fonts/roboto';
import { Nunito_800ExtraBold } from '@expo-google-fonts/nunito';
import { AppProviders } from './providers/AppProviders';
import { Loader } from '@shared/ui/Loader';

export default function App() {
  const [fontsLoaded] = useFonts({
    Roboto_500Medium,
    Roboto_700Bold,
    Roboto_800ExtraBold,
    Nunito_800ExtraBold,
  });

  if (!fontsLoaded) {
    return <Loader fullscreen />;
  }

  return (
    <>
      <StatusBar style="dark" />
      <AppProviders />
    </>
  );
}
