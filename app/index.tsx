import AsyncStorage from '@react-native-async-storage/async-storage';
import { Redirect } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';

export default function AppEntry() {
  const [initialRoute, setInitialRoute] = useState<"/WelcomeScreen" | "/(tabs)" | "/Auth" | null>(null);

  useEffect(() => {
    AsyncStorage.getItem('hasLaunched').then(value => {
      if (value === null) {
        setInitialRoute('/WelcomeScreen');
      } else {
        setInitialRoute('/Auth');
      }
    });
  }, []);

  if (!initialRoute) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return <Redirect href={initialRoute} />;
}
