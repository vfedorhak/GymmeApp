import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Keyboard, KeyboardAvoidingView, Platform, StyleSheet, Text, TextInput, TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native';

export default function AddDish() {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [inputFocused, setInputFocused] = useState(false);
  const router = useRouter();

  return (
    <LinearGradient
      colors={['#e3dafe', '#f6f6fa', '#f6f6fa']}
      start={{ x: 0.5, y: 0 }}
      end={{ x: 0.5, y: 1 }}
      style={{ flex: 1 }}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <TouchableOpacity style={styles.backButton} onPress={() => { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); router.back(); }}>
            <Ionicons name="arrow-back" size={28} color="#111" />
          </TouchableOpacity>
          <View style={{ flex: 1, paddingHorizontal: 24, paddingTop: 12 }}>
            <Text style={styles.label}>Name</Text>
            <TextInput
              style={styles.input}
              placeholder="Please enter the name"
              placeholderTextColor="#bbb"
              value={name}
              onChangeText={setName}
              returnKeyType="done"
              onFocus={() => setInputFocused(true)}
              onBlur={() => setInputFocused(false)}
            />
            <Text style={[styles.label, { marginTop: 32 }]}>Description</Text>
            <TextInput
              style={[styles.input, { height: 180, textAlignVertical: 'top', paddingTop: 16 }]}
              placeholder={"Enter description for example:\n\n4 scrambled eggs with toast with cheese and 200ml of orange juice"}
              placeholderTextColor="#bbb"
              value={description}
              onChangeText={setDescription}
              multiline
              onFocus={() => setInputFocused(true)}
              onBlur={() => setInputFocused(false)}
            />
          </View>
          {!inputFocused && (
            <View style={{ paddingHorizontal: 16, paddingBottom: 32, backgroundColor: 'transparent' }}>
              <TouchableOpacity 
                style={[styles.nextButton, { backgroundColor: '#fff', flexDirection: 'row', justifyContent: 'center', alignItems: 'center' }]} 
                activeOpacity={0.8}
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  router.push('/Camera');
                }}
              >
                <Ionicons name="camera-outline" size={24} color="#111" style={{ marginRight: 8 }} />
                <Text style={[styles.nextButtonText, { color: '#111' }]}>Take photo</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.nextButton, { marginTop: 16 }]} 
                activeOpacity={0.8}
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  
                }}
              >
                <Text style={styles.nextButtonText}>Next</Text>
              </TouchableOpacity>
            </View>
          )}
        </KeyboardAvoidingView>
      </TouchableWithoutFeedback>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  backButton: {
    marginTop: 56,
    marginLeft: 16,
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
    position: 'absolute',
    zIndex: 10,
  },
  label: {
    fontSize: 28,
    fontFamily: 'SFProRoundedBold',
    color: '#111',
    marginBottom: 16,
    marginTop: 96,
  },
  input: {
    backgroundColor: '#fff',
    borderRadius: 14,
    fontSize: 16,
    fontFamily: 'SFProRoundedRegular',
    color: '#111',
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginBottom: 0,
    shadowColor: '#000',
    shadowOpacity: 0.03,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
  },
  nextButton: {
    backgroundColor: '#000',
    borderRadius: 24,
    height: 64,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 24,
  },
  nextButtonText: {
    color: '#fff',
    fontSize: 20,
    fontFamily: 'SFProRoundedMedium',
    fontWeight: '500',
  },
}); 