import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React from 'react';
import { SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function GenderScreen() {
  const router = useRouter();

  const handleHaptic = async () => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  const handleOption = async () => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.push('/BirthDate');
  };

  const handleBack = async () => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.back();
  };

  return (
    <LinearGradient
      colors={['#e3dafe', '#f6f6fa', '#f6f6fa']}
      start={{ x: 0.5, y: 0 }}
      end={{ x: 0.5, y: 1 }}
      style={styles.gradient}
    >
      <SafeAreaView style={styles.safeArea}>
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
          <Ionicons name="chevron-back" size={28} color="#222" />
        </TouchableOpacity>
        <View style={styles.content}>
          <Text style={styles.sectionTitle}>Body data</Text>
          <Text style={styles.title}>How do you identify?</Text>
          <Text style={styles.subtitle}>This will help to find tips related to your physiology</Text>

          <View style={styles.buttonsContainer}>
            <TouchableOpacity style={styles.optionButton} onPress={handleOption}>
              <Text style={styles.optionText}>Male</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.optionButton} onPress={handleOption}>
              <Text style={styles.optionText}>Female</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.optionButton} onPress={handleOption}>
              <Text style={styles.optionText}>Prefer not to answer</Text>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  backButton: {
    marginTop: 8,
    marginLeft: 8,
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  sectionTitle: {
    color: '#23408e',
    fontSize: 20,
    fontWeight: '500',
    marginTop: 20,
    marginBottom: 12,
    fontFamily: 'SFProRoundedRegular',
  },
  title: {
    fontSize: 28,
    textAlign: 'center',
    marginBottom: 8,
    marginTop: 8,
    fontFamily: 'SFProRoundedMedium',
  },
  subtitle: {
    fontSize: 16,
    color: '#999',
    textAlign: 'center',
    marginBottom: 32,
    fontFamily: 'SFProRoundedRegular',
  },
  buttonsContainer: {
    width: '100%',
    marginTop: 16,
    gap: 20,
  },
  optionButton: {
    backgroundColor: '#fff',
    borderRadius: 24,
    paddingVertical: 24,
    alignItems: 'center',
    marginBottom: 0,
    width: '100%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  optionText: {
    fontSize: 20,
    color: '#111',
    fontWeight: '500',
    fontFamily: 'SFProRoundedMedium',
  },
});
