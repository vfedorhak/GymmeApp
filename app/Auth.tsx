import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Image, SafeAreaView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function AuthScreen() {
  const router = useRouter();
  const [email, setEmail] = useState('');

  const handleContinue = async () => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    // Тут можна додати перевірку email
    router.push('/Gender');
  };

  const handleHaptic = async () => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  return (
    <LinearGradient
      colors={['#e3dafe', '#f6f6fa', '#f6f6fa']}
      start={{ x: 0.5, y: 0 }}
      end={{ x: 0.5, y: 1 }}
      style={styles.gradient}
    >
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.innerContainer}>
          <Text style={styles.title}>Welcome to GymMe!</Text>
          <Text style={styles.subtitle}>Enter your email to Sign Up or Sign In</Text>

          <Text style={styles.label}>Email address</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your email"
            placeholderTextColor="#aaa"
            keyboardType="email-address"
          />

          <TouchableOpacity style={styles.continueButton} onPress={handleHaptic}>
            <Text style={styles.continueButtonText}>Continue</Text>
          </TouchableOpacity>

          <View style={styles.orRow}>
            <View style={styles.line} />
            <Text style={styles.orText}>OR</Text>
            <View style={styles.line} />
          </View>

          <TouchableOpacity style={styles.googleButton} onPress={handleContinue}>
            <Image source={require('../assets/images/GoogleIcon.png')} style={styles.googleIcon} />
            <Text style={styles.googleButtonText}>Continue with Google</Text>
          </TouchableOpacity>

          <Text style={styles.terms}>
            By signing up, you are creating a GymMe account and agree to GymMe's{' '}
            <Text style={styles.link}>Terms</Text> & <Text style={styles.link}>Privacy Policy</Text>
          </Text>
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
  innerContainer: {
    flex: 1,
    paddingHorizontal: 25,
    paddingTop: 24,
    justifyContent: 'flex-start',
  },
  title: {
    fontSize: 32,
    fontFamily: 'SFProRoundedBold',
    marginTop: 24,
    marginBottom: 8,
    color: '#111',
  },
  subtitle: {
    fontSize: 18,
    color: '#888',
    marginBottom: 32,
    fontFamily: 'SFProRoundedRegular',
  },
  label: {
    fontSize: 18,
    fontFamily: 'SFProRoundedMedium',
    marginBottom: 8,
    color: '#111',
  },
  input: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#eee',
    fontFamily: 'SFProRoundedMedium'
  },
  continueButton: {
    backgroundColor: '#000',
    borderRadius: 32,
    paddingVertical: 18,
    alignItems: 'center',
    marginBottom: 24,
  },
  continueButtonText: {
    color: '#fff',
    fontSize: 20,
    fontFamily: 'SFProRoundedMedium',
  },
  orRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: '#bbb',
  },
  orText: {
    marginHorizontal: 12,
    color: '#888',
    fontSize: 12,
    fontFamily: 'SFProRoundedLight'
  },
  googleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    borderColor: '#bbb',
    borderWidth: 1.5,
    borderRadius: 32,
    paddingVertical: 14,
    justifyContent: 'center',
    marginBottom: 24
  },
  googleIcon: {
    width: 24,
    height: 24,
    marginRight: 20,
    resizeMode: 'contain',
  },
  googleButtonText: {
    fontSize: 18,
    color: '#222',
    fontFamily: 'SFProRoundedMedium'
  },
  terms: {
    color: '#888',
    fontSize: 13,
    textAlign: 'center',
    marginTop: 12,
    fontFamily: 'SFProRoundedRegular'
  },
  link: {
    textDecorationLine: 'underline',
    color: '#222',
    fontFamily: 'SFProRoundedMedium'
  },
});
