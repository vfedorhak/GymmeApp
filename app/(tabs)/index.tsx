// HomeScreen.tsx

import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Dimensions,
  Easing,
  PanResponder,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Svg, { Circle, G } from 'react-native-svg';

const SCREEN_WIDTH = Dimensions.get('window').width;
const AnimatedCircle = Animated.createAnimatedComponent(Circle);

type DailyData = {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
};

type MockDataType = {
  [key: string]: DailyData;
};

const today = new Date();
const mockData: MockDataType = {};
for (let i = -21; i <= 21; i++) {
  const date = new Date(today);
  date.setDate(today.getDate() + i);
  const dateKey = date.toISOString().split('T')[0];

  mockData[dateKey] = {
    calories: Math.floor(Math.random() * 500) + 1000,
    protein: Math.floor(Math.random() * 20) + 40,
    carbs: Math.floor(Math.random() * 30) + 70,
    fat: Math.floor(Math.random() * 15) + 35,
  };
}

const CALORIES_GOAL = 2450;
const PROTEIN_GOAL = 140;
const CARBS_GOAL = 140;
const FAT_GOAL = 140;

const CIRCLE_SIZE = 180;
const STROKE_WIDTH = 16;
const RADIUS = (CIRCLE_SIZE - STROKE_WIDTH) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

function CircularProgress({ progress, children }: { progress: number; children?: React.ReactNode }) {
  const animatedProgress = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.spring(animatedProgress, {
      toValue: progress,
      useNativeDriver: true,
      tension: 20,
      friction: 7,
    }).start();
  }, [progress]);

  const strokeDashoffset = animatedProgress.interpolate({
    inputRange: [0, 1],
    outputRange: [CIRCUMFERENCE, 0],
  });

  return (
    <View style={{ width: CIRCLE_SIZE, height: CIRCLE_SIZE, justifyContent: 'center', alignItems: 'center' }}>
      <Svg width={CIRCLE_SIZE} height={CIRCLE_SIZE}>
        <G rotation={-90} origin={`${CIRCLE_SIZE / 2}, ${CIRCLE_SIZE / 2}`}>
          <Circle
            stroke="#e5e5e5"
            fill="none"
            cx={CIRCLE_SIZE / 2}
            cy={CIRCLE_SIZE / 2}
            r={RADIUS}
            strokeWidth={STROKE_WIDTH}
          />
          <AnimatedCircle
            stroke="#4cd964"
            fill="none"
            cx={CIRCLE_SIZE / 2}
            cy={CIRCLE_SIZE / 2}
            r={RADIUS}
            strokeWidth={STROKE_WIDTH}
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
          />
        </G>
      </Svg>
      <View style={[StyleSheet.absoluteFillObject, { justifyContent: 'center', alignItems: 'center' }]}>
        {children}
      </View>
    </View>
  );
}

function MacroBar({ label, value, goal, color }: { label: string; value: number; goal: number; color: string }) {
  const progress = Math.min(value / goal, 1);
  const animatedWidth = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.spring(animatedWidth, {
      toValue: progress,
      useNativeDriver: false,
      tension: 20,
      friction: 7,
    }).start();
  }, [progress]);

  return (
    <View style={styles.macroRow}>
      <Text style={styles.macroLabel}>{label}</Text>
      <Text style={styles.macroValue}>{value}g / {goal}g</Text>
      <View style={styles.macroBarBg}>
        <Animated.View
          style={[
            styles.macroBarFill,
            {
              width: animatedWidth.interpolate({
                inputRange: [0, 1],
                outputRange: ['0%', '100%'],
              }),
              backgroundColor: color,
            },
          ]}
        />
      </View>
    </View>
  );
}

function getCalendarDays(centerDate: Date) {
  const days = [];
  for (let i = -3; i <= 3; i++) {
    const d = new Date(centerDate);
    d.setDate(centerDate.getDate() + i);
    days.push({
      key: d.toISOString(),
      date: d,
      day: d.getDate(),
      weekDay: d.toLocaleString('en-US', { weekday: 'short' }),
      isToday: d.toDateString() === new Date().toDateString(),
    });
  }
  return days;
}

export default function HomeScreen() {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [centerDate, setCenterDate] = useState(new Date());
  const translateX = useRef(new Animated.Value(0)).current;
  const router = useRouter();

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, gestureState) =>
        Math.abs(gestureState.dx) > Math.abs(gestureState.dy) && Math.abs(gestureState.dx) > 10,
      onPanResponderRelease: (_, gesture) => {
        if (gesture.dx < -50) {
          // Swipe left
          Animated.timing(translateX, {
            toValue: -SCREEN_WIDTH,
            duration: 400,
            easing: Easing.out(Easing.cubic),
            useNativeDriver: true,
          }).start(() => {
            setCenterDate(prev => {
              const newDate = new Date(prev);
              newDate.setDate(newDate.getDate() + 7);
              const weekDays = getCalendarDays(newDate);
              const today = new Date();
              const todayInWeek = weekDays.find(d => d.date.toDateString() === today.toDateString());
              if (todayInWeek) {
                setSelectedDate(todayInWeek.date);
              } else {
                setSelectedDate(weekDays[3].date);
              }
              return newDate;
            });
            translateX.setValue(SCREEN_WIDTH);
            Animated.timing(translateX, {
              toValue: 0,
              duration: 400,
              easing: Easing.out(Easing.cubic),
              useNativeDriver: true,
            }).start();
          });
        } else if (gesture.dx > 50) {
          // Swipe right
          Animated.timing(translateX, {
            toValue: SCREEN_WIDTH,
            duration: 400,
            easing: Easing.out(Easing.cubic),
            useNativeDriver: true,
          }).start(() => {
            setCenterDate(prev => {
              const newDate = new Date(prev);
              newDate.setDate(newDate.getDate() - 7);
              const weekDays = getCalendarDays(newDate);
              const today = new Date();
              const todayInWeek = weekDays.find(d => d.date.toDateString() === today.toDateString());
              if (todayInWeek) {
                setSelectedDate(todayInWeek.date);
              } else {
                setSelectedDate(weekDays[3].date);
              }
              return newDate;
            });
            translateX.setValue(-SCREEN_WIDTH);
            Animated.timing(translateX, {
              toValue: 0,
              duration: 400,
              easing: Easing.out(Easing.cubic),
              useNativeDriver: true,
            }).start();
          });
        }
      },
    })
  ).current;

  const calendarDays = getCalendarDays(centerDate);
  const selectedDateKey = selectedDate.toISOString().split('T')[0];
  const selectedData = mockData[selectedDateKey] || { calories: 0, protein: 0, carbs: 0, fat: 0 };

  const handleDateSelect = (date: Date) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setSelectedDate(date);
  };

  return (
    <LinearGradient
      colors={['#e3dafe', '#f6f6fa', '#f6f6fa']}
      start={{ x: 0.5, y: 0 }}
      end={{ x: 0.5, y: 1 }}
      style={styles.gradient}
      {...panResponder.panHandlers}
    >
      <Animated.View style={{ flex: 1, transform: [{ translateX }], opacity: 1 }}>
        <ScrollView
          style={styles.container}
          contentContainerStyle={{ paddingBottom: 64 }}
          showsVerticalScrollIndicator={false}
        >
          <View style={{ alignItems: 'center', marginTop: 48 }}>
            <Text style={styles.dateTitle}>
              {selectedDate.toLocaleString('en-US', { month: 'long' })} {selectedDate.getDate()}
            </Text>
            <Text style={styles.dateSubtitle}>
              {selectedDate.toLocaleString('en-US', { weekday: 'long' })}
            </Text>
          </View>

          <View style={styles.calendarRow}>
            {calendarDays.map((item) => (
              <TouchableOpacity
                key={item.key}
                style={{ width: 48, alignItems: 'center', marginHorizontal: 6 }}
                onPress={() => handleDateSelect(item.date)}
                activeOpacity={0.7}
              >
                <Text style={styles.calendarDay}>{item.weekDay[0]}</Text>
                <View style={item.date.toDateString() === selectedDate.toDateString() ? styles.calendarCircle : undefined}>
                  <Text style={item.date.toDateString() === selectedDate.toDateString() ? styles.calendarDayActive : styles.calendarDayNum}>
                    {item.day}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>

          <View style={{ alignItems: 'center', marginTop: 24 }}>
            <CircularProgress progress={Math.min(selectedData.calories / CALORIES_GOAL, 1)}>
              <View style={{ alignItems: 'center' }}>
                <Text style={styles.circleText}>
                  <Text style={{ color: '#bbb', fontWeight: '700' }}>{selectedData.calories}</Text>
                  <Text style={{ color: '#000', fontWeight: '400' }}>/{CALORIES_GOAL}</Text>
                </Text>
                <Text style={styles.circleSubText}>Calories</Text>
              </View>
            </CircularProgress>
          </View>

          <View style={styles.macrosBlock}>
            <MacroBar label="Protein" value={selectedData.protein} goal={PROTEIN_GOAL} color="#ff6b6b" />
            <MacroBar label="Carbs" value={selectedData.carbs} goal={CARBS_GOAL} color="#ffbe5b" />
            <MacroBar label="Fat" value={selectedData.fat} goal={FAT_GOAL} color="#ffe66d" />
          </View>

          {/* Food Section */}
          <Text style={[styles.sectionTitle, { marginLeft: 18, marginTop: 0 }]}>Food</Text>
          <View style={styles.foodBlock}>
            <View style={styles.foodRow}>
              <Text style={styles.foodName}>Breakfast</Text>
              <Text style={styles.foodKcal}>654kcal</Text>
            </View>
          </View>
          <TouchableOpacity 
            style={styles.addDishBlock} 
            activeOpacity={0.7}
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              router.push('/AddDish');
            }}
          >
            <Ionicons name="add-circle-outline" size={24} color="#111" style={{ marginRight: 8 }} />
            <Text style={styles.addDishText}>Add a dish</Text>
          </TouchableOpacity>

          {/* Liquids Section */}
          <Text style={[styles.sectionTitle, { marginLeft: 18, marginTop: 24 }]}>Liquids</Text>
          <View style={styles.foodBlock}>
            <View style={styles.foodRow}>
              <Text style={styles.foodName}>Wine</Text>
              <Text style={styles.foodKcal}>100kcal</Text>
            </View>
          </View>
          <TouchableOpacity 
            style={styles.addDishBlock} 
            activeOpacity={0.7}
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            }}
          >
            <Ionicons name="add-circle-outline" size={24} color="#111" style={{ marginRight: 8 }} />
            <Text style={styles.addDishText}>Add a liquid</Text>
          </TouchableOpacity>
          <View style={{ height: 32 }} />
        </ScrollView>
      </Animated.View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  // залишаються ті самі як у твоєму коді — не переписую для економії місця
  gradient: { flex: 1 },
  container: { flex: 1 },
  dateTitle: { fontSize: 28, fontFamily: 'SFProRoundedMedium', color: '#111', marginTop: 12 },
  dateSubtitle: { fontSize: 16, color: '#888', fontFamily: 'SFProRoundedRegular', marginBottom: 12 },
  calendarRow: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginTop: 8, marginBottom: 0 },
  calendarDay: { color: '#888', fontSize: 16, fontFamily: 'SFProRoundedMedium', marginBottom: 2 },
  calendarDayNum: { color: '#111', fontSize: 18, fontFamily: 'SFProRoundedMedium', textAlign: 'center', paddingVertical: 2 },
  calendarDayActive: { color: '#fff', fontSize: 18, fontFamily: 'SFProRoundedMedium', textAlign: 'center', paddingVertical: 2 },
  calendarCircle: { backgroundColor: '#111', borderRadius: 20, width: 36, height: 36, justifyContent: 'center', alignItems: 'center' },
  circleText: { fontSize: 22, textAlign: 'center', fontFamily: 'SFProRoundedMedium' },
  circleSubText: { fontSize: 16, color: '#888', fontFamily: 'SFProRoundedRegular' },
  macrosBlock: {
    backgroundColor: '#fff',
    borderRadius: 20,
    marginHorizontal: 16,
    marginTop: 24,
    marginBottom: 24,
    padding: 18,
    shadowColor: '#000',
    shadowOpacity: 0.03,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
  },
  macroRow: { marginBottom: 16 },
  macroLabel: { fontSize: 16, color: '#111', fontFamily: 'SFProRoundedMedium', marginBottom: 2 },
  macroValue: { fontSize: 15, color: '#888', fontFamily: 'SFProRoundedRegular', position: 'absolute', right: 0, top: 0 },
  macroBarBg: { height: 5, backgroundColor: '#eee', borderRadius: 3, marginTop: 8, marginBottom: 0, width: '100%', overflow: 'hidden' },
  macroBarFill: { height: 5, borderRadius: 3 },
  sectionTitle: { fontSize: 24, fontFamily: 'SFProRoundedBold', color: '#111', marginBottom: 12 },
  foodBlock: {
    backgroundColor: '#fff',
    borderRadius: 20,
    marginHorizontal: 16,
    marginBottom: 18,
    padding: 0,
    height: 72,
    justifyContent: 'center',
  },
  foodRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: 72,
    paddingHorizontal: 18,
  },
  foodName: {
    fontSize: 18,
    fontFamily: 'SFProRoundedMedium',
    color: '#111',
    textAlignVertical: 'center',
  },
  foodKcal: {
    fontSize: 16,
    color: '#888',
    fontFamily: 'SFProRoundedRegular',
    textAlignVertical: 'center',
  },
  addDishBlock: {
    backgroundColor: '#fff',
    borderRadius: 20,
    marginHorizontal: 16,
    marginBottom: 18,
    marginTop: 0,
    height: 72,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  addDishText: {
    fontSize: 18,
    color: '#111',
    fontFamily: 'SFProRoundedMedium',
    textAlignVertical: 'center',
  },
});