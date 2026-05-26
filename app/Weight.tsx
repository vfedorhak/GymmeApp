import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useRef, useState } from 'react';
import { FlatList, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Animated, { Extrapolate, interpolate, runOnJS, useAnimatedScrollHandler, useAnimatedStyle, useSharedValue } from 'react-native-reanimated';

const HEIGHT_INTEGER = Array.from({ length: 151 }, (_, i) => (40 + i).toString()); // 70-220
const HEIGHT_DECIMAL = Array.from({ length: 10 }, (_, i) => i.toString()); // 0-9
const ITEM_HEIGHT = 48;
const VISIBLE_ITEMS = 5;

const PickerItem = React.memo(({ item, index, value, scrollY, isCenter }: any) => {
  const animatedStyle = useAnimatedStyle(() => {
    const distance = Math.abs(scrollY.value - index * ITEM_HEIGHT);
    const scale = interpolate(
      distance,
      [0, ITEM_HEIGHT, ITEM_HEIGHT * 2],
      [1, 0.7, 0.5],
      Extrapolate.CLAMP
    );
    const opacity = interpolate(
      distance,
      [0, ITEM_HEIGHT, ITEM_HEIGHT * 2],
      [1, 0.8, 0.6],
      Extrapolate.CLAMP
    );
    return {
      transform: [{ scale }],
      opacity,
    };
  });

  return (
    <Animated.View style={[{ height: ITEM_HEIGHT, justifyContent: 'center', alignItems: 'center' }, animatedStyle]}>
      <Text style={[styles.pickerItem, isCenter && styles.pickerItemSelected]}>{item}</Text>
    </Animated.View>
  );
});

function PickerColumn({ data, value, onChange }: { data: string[]; value: string; onChange: (v: string) => void }) {
  const flatListRef = useRef<FlatList>(null);
  const scrollY = useSharedValue(0);
  const [scrollIndex, setScrollIndex] = useState(data.indexOf(value));

  React.useEffect(() => {
    const idx = data.indexOf(value);
    if (idx !== -1 && flatListRef.current) {
      setTimeout(() => {
        flatListRef.current?.scrollToIndex({ index: idx, animated: false });
      }, 10);
    }
  }, []);

  const onScroll = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollY.value = event.contentOffset.y;
      const idx = Math.round(event.contentOffset.y / ITEM_HEIGHT);
      runOnJS(setScrollIndex)(idx);
    },
  });

  const onMomentumScrollEnd = (e: any) => {
    const idx = Math.round(e.nativeEvent.contentOffset.y / ITEM_HEIGHT);
    if (data[idx] !== value) {
      onChange(data[idx]);
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
  };

  return (
    <Animated.FlatList
      ref={flatListRef}
      data={data}
      keyExtractor={(item) => item}
      showsVerticalScrollIndicator={false}
      snapToInterval={ITEM_HEIGHT}
      decelerationRate="fast"
      bounces={false}
      style={{ flex: 1 }}
      contentContainerStyle={{ paddingVertical: (ITEM_HEIGHT * (VISIBLE_ITEMS - 1)) / 2 }}
      getItemLayout={(_, index) => ({ length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index })}
      onMomentumScrollEnd={onMomentumScrollEnd}
      onScroll={onScroll}
      scrollEventThrottle={16}
      renderItem={({ item, index }) => (
        <PickerItem
          item={item}
          index={index}
          value={value}
          scrollY={scrollY}
          isCenter={index === scrollIndex}
        />
      )}
    />
  );
}

export default function Weight() {
  const router = useRouter();
  const [integer, setInteger] = useState('75');
  const [decimal, setDecimal] = useState('0');

  const handleBack = async () => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.back();
  };

  const handleNext = async () => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.push('/Achievement');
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
          <Text style={styles.title}>What's Your Current Weight?</Text>
          <Text style={styles.subtitle}>Specify you weight as closely as possible</Text>

          <View style={{ position: 'relative', width: '100%', height: ITEM_HEIGHT * VISIBLE_ITEMS, marginBottom: 32 }}>
            <View style={styles.pickerHighlight} pointerEvents="none" />
            <View style={styles.pickerRow}>
              <View style={{ flex: 1, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginRight: 8 }}>
                <View style={{ width: 60 }}>
                  <PickerColumn data={HEIGHT_INTEGER} value={integer} onChange={setInteger} />
                </View>
                <View style={{ width: 30, alignItems: 'center', justifyContent: 'center' }}>
                  <Text style={{ fontSize: 32, color: '#fff', fontWeight: 'bold', marginTop: -7 }}>.</Text>
                </View>
                <View style={{ width: 40 }}>
                  <PickerColumn data={HEIGHT_DECIMAL} value={decimal} onChange={setDecimal} />
                </View>
              </View>
              <View style={{ width: 36, alignItems: 'flex-end', justifyContent: 'center', marginLeft: -60, marginRight: 20}}>
                <Text style={{ fontSize: 22, color: '#fff', fontFamily: 'SFProRoundedMedium' }}>kg</Text>
              </View>
            </View>
          </View>
        </View>
        <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
          <Text style={styles.nextButtonText}>Next</Text>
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
  pickerRow: {
    flexDirection: 'row',
    width: '100%',
    height: ITEM_HEIGHT * VISIBLE_ITEMS,
    backgroundColor: 'transparent',
    borderRadius: 24,
    overflow: 'hidden',
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    zIndex: 2,
  },
  pickerHighlight: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: (ITEM_HEIGHT * ((VISIBLE_ITEMS - 1) / 2)),
    height: ITEM_HEIGHT,
    backgroundColor: '#111',
    borderRadius: 16,
    zIndex: 1,
  },
  pickerItem: {
    fontSize: 22,
    color: '#888',
    fontFamily: 'SFProRoundedMedium',
    zIndex: 2,
  },
  pickerItemSelected: {
    color: '#fff',
    fontFamily: 'SFProRoundedMedium',
    zIndex: 2,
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
  optionsBlock: {
    backgroundColor: '#111',
    borderRadius: 24,
    paddingVertical: 8,
    width: '100%',
    marginTop: 16,
    marginBottom: 32,
  },
  optionRow: {
    paddingVertical: 22,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.08)',
  },
  optionText: {
    color: '#fff',
    fontSize: 20,
    fontFamily: 'SFProRoundedMedium',
  },
}); 