import { Ionicons } from '@expo/vector-icons';
import { Camera } from 'expo-camera';
import { useRouter } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import { Dimensions, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

export default function CameraScreen() {
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [flash, setFlash] = useState<any>(undefined);
  const cameraRef = useRef<any>(null);
  const router = useRouter();

  const CameraType = (Camera as any).Type;
  const FlashMode = (Camera as any).FlashMode;
  const CameraComponent = Camera as any;

  useEffect(() => {
    (async () => {
      const { status } = await Camera.requestCameraPermissionsAsync();
      setHasPermission(status === 'granted');
    })();
    if (FlashMode && flash === undefined) {
      setFlash(FlashMode.off);
    }
  }, [FlashMode]);

  if (hasPermission === null || flash === undefined || !CameraType || !FlashMode) {
    return <View style={{ flex: 1, backgroundColor: '#000' }} />;
  }
  if (hasPermission === false) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#000' }}>
        <Text style={{ color: '#fff' }}>No access to camera</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: '#000' }}>
      <CameraComponent
        ref={cameraRef}
        style={StyleSheet.absoluteFill}
        type={CameraType.back}
        flashMode={flash}
        ratio="16:9"
      />
      {/* Top bar */}
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.doneText}>Done</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setFlash(flash === FlashMode.off ? FlashMode.on : FlashMode.off)}>
          <Ionicons name="flash" size={28} color="#fff" style={{ marginRight: 8 }} />
        </TouchableOpacity>
      </View>
      {/* Overlay for focus */}
      <View pointerEvents="none" style={styles.overlayContainer}>
        <View style={styles.focusRect} />
      </View>
      {/* Shutter button */}
      <View style={styles.shutterContainer}>
        <TouchableOpacity style={styles.shutterButton} />
      </View>
    </View>
  );
}

const OVERLAY_SIZE = SCREEN_WIDTH * 0.75;

const styles = StyleSheet.create({
  topBar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 80,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 32,
    zIndex: 10,
  },
  doneText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '600',
    fontFamily: 'SFProRoundedBold',
  },
  overlayContainer: {
    position: 'absolute',
    top: (SCREEN_HEIGHT - OVERLAY_SIZE) / 2,
    left: (SCREEN_WIDTH - OVERLAY_SIZE) / 2,
    width: OVERLAY_SIZE,
    height: OVERLAY_SIZE,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 5,
  },
  focusRect: {
    width: OVERLAY_SIZE,
    height: OVERLAY_SIZE,
    borderRadius: 24,
    borderWidth: 6,
    borderColor: 'rgba(255,255,255,0.95)',
    borderStyle: 'solid',
    opacity: 1,
  },
  shutterContainer: {
    position: 'absolute',
    bottom: 48,
    left: 0,
    right: 0,
    alignItems: 'center',
    zIndex: 10,
  },
  shutterButton: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: '#fff',
    borderWidth: 4,
    borderColor: '#eee',
  },
});