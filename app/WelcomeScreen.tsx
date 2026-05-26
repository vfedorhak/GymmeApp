import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Haptics from 'expo-haptics';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Animated, { runOnJS, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

const TITLES = [
  'Welcome to GymMe!',
  'Your nutritionist🥦',
  'Your fitness assistant🤓',
  'Your personal trainer💪',
  'Your health coach🏃‍♂️',
];

export default function WelcomeScreen() {
  const router = useRouter();
  const [index, setIndex] = useState(0);
  const opacity = useSharedValue(1);

  useEffect(() => {
    const interval = setInterval(() => {
      opacity.value = withTiming(0, { duration: 750 }, (finished) => {
        if (finished) {
          runOnJS(setIndex)((index + 1) % TITLES.length);
          opacity.value = withTiming(1, { duration: 750 });
        }
      });
    }, 2000);

    return () => clearInterval(interval);
  }, [index]);

  useEffect(() => {
    console.log('Current index:', index, 'Current title:', TITLES[index]);
  }, [index]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  const handleGetStarted = async () => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    await AsyncStorage.setItem('hasLaunched', 'true');
    router.replace('/Auth');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.centerContent}>
        <Animated.Text style={[styles.title, animatedStyle]}>
          {TITLES[index]}
        </Animated.Text>
      </View>
      <TouchableOpacity style={styles.button} onPress={handleGetStarted}>
        <Text style={styles.buttonText}>Let's get started 💪</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    justifyContent: 'space-between',
  },
  centerContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontFamily: 'SFProRoundedBold',
    textAlign: 'center',
  },
  button: {
    backgroundColor: '#000',
    borderRadius: 30,
    margin: 20,
    paddingVertical: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '500',
    fontFamily: 'SFProRoundedMedium'
  },
});
