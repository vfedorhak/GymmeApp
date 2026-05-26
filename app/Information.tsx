import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, SafeAreaView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function InformationScreen() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [surname, setSurname] = useState('');

  const handleBack = async () => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.back();
  };

  const handleNext = async () => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.push('/(tabs)');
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
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <View style={styles.content}>
            <Text style={styles.sectionTitle}>Information</Text>
            <Text style={styles.title}>How can I call you?</Text>

            <View style={styles.inputBlock}>
              <Text style={styles.label}>Name</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter your name"
                placeholderTextColor="#888"
                value={name}
                onChangeText={setName}
                autoCapitalize="words"
              />
            </View>
            <View style={styles.inputBlock}>
              <Text style={styles.label}>Surname</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter your surname"
                placeholderTextColor="#888"
                value={surname}
                onChangeText={setSurname}
                autoCapitalize="words"
              />
            </View>
          </View>
        </KeyboardAvoidingView>
        <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
          <Text style={styles.nextButtonText}>Let's get started 💪</Text>
        </TouchableOpacity>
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
    marginBottom: 32,
    marginTop: 8,
    fontFamily: 'SFProRoundedMedium',
  },
  inputBlock: {
    width: '100%',
    marginBottom: 18,
  },
  label: {
    fontSize: 18,
    fontFamily: 'SFProRoundedMedium',
    color: '#111',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#fff',
    borderRadius: 14,
    paddingVertical: 18,
    paddingHorizontal: 16,
    fontSize: 17,
    fontFamily: 'SFProRoundedRegular',
    color: '#111',
    borderWidth: 0,
  },
  nextButton: {
    backgroundColor: '#000',
    borderRadius: 30,
    margin: 20,
    paddingVertical: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nextButtonText: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '500',
    fontFamily: 'SFProRoundedMedium',
  },
}); 