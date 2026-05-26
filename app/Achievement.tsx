import { FontAwesome5, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React from 'react';
import { SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function AchievementScreen() {
  const router = useRouter();

  const handleBack = async () => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.back();
  };

  const handleOption = async (goal: string) => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.push('/TargetWeight');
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
          <Text style={styles.sectionTitle}>Achivement</Text>
          <Text style={styles.title}>What goal do you plan to{`\n`}achieve?</Text>

          <View style={styles.optionsBlock}>
            <TouchableOpacity style={styles.optionRow} onPress={() => handleOption('lose')}>
              <MaterialCommunityIcons name="run-fast" size={28} color="#111" style={styles.optionIcon} />
              <View style={styles.optionTextBlock}>
                <Text style={styles.optionTitle}>Lose weight</Text>
                <Text style={styles.optionSubtitle}>Lose fat without losing muscles</Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity style={styles.optionRow} onPress={() => handleOption('maintain')}>
              <FontAwesome5 name="weight" size={26} color="#111" style={styles.optionIcon} />
              <View style={styles.optionTextBlock}>
                <Text style={styles.optionTitle}>Maintain weight</Text>
                <Text style={styles.optionSubtitle}>Keep your current weight and improve body</Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity style={styles.optionRow} onPress={() => handleOption('gain')}>
              <Ionicons name="barbell" size={28} color="#111" style={styles.optionIcon} />
              <View style={styles.optionTextBlock}>
                <Text style={styles.optionTitle}>Gain weight</Text>
                <Text style={styles.optionSubtitle}>Let's build some muscles</Text>
              </View>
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
    marginBottom: 32,
    marginTop: 8,
    fontFamily: 'SFProRoundedMedium',
  },
  optionsBlock: {
    width: '100%',
    gap: 20,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 24,
    paddingVertical: 22,
    paddingHorizontal: 18,
    marginBottom: 0,
    width: '100%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  optionIcon: {
    marginRight: 28,
    marginLeft: 8,
  },
  optionTextBlock: {
    flex: 1,
  },
  optionTitle: {
    fontSize: 20,
    color: '#111',
    fontWeight: '500',
    fontFamily: 'SFProRoundedMedium',
  },
  optionSubtitle: {
    fontSize: 15,
    color: '#888',
    fontFamily: 'SFProRoundedRegular',
    marginTop: 2,
  },
}); 