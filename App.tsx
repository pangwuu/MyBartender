import 'react-native-get-random-values';
import React from 'react';
import { View, StyleSheet, StatusBar } from 'react-native';
import { useFonts, Fraunces_400Regular, Fraunces_700Bold } from '@expo-google-fonts/fraunces';
import { useFonts as useInterFonts, Inter_400Regular, Inter_600SemiBold, Inter_700Bold } from '@expo-google-fonts/inter';
import { Amplify } from 'aws-amplify';
import amplifyOutputs from './amplify_outputs.json';

import { AppNavigator } from './src/navigation/AppNavigator';
import { AgeGateModal } from './src/components/AgeGateModal';
import { theme } from './src/theme/tokens';

// Initialize AWS Amplify with deployed cloud resources
Amplify.configure(amplifyOutputs);

export default function App() {
  const [frauncesLoaded] = useFonts({
    Fraunces_400Regular,
    Fraunces_700Bold,
  });

  const [interLoaded] = useInterFonts({
    Inter_400Regular,
    Inter_600SemiBold,
    Inter_700Bold,
  });

  if (!frauncesLoaded || !interLoaded) {
    return null;
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <AppNavigator />
      <AgeGateModal />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.bgBase,
  },
});
