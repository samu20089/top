import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import { router } from 'expo-router';
import * as Location from 'expo-location';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withSequence,
  Easing,
} from 'react-native-reanimated';
import Svg, { Rect, Path, Circle, G } from 'react-native-svg';
import { Screen } from '../../components/Screen';
import { Header } from '../../components/Header';
import { CTA } from '../../components/CTA';
import { LOOP } from '../../constants/colors';

export default function LocationPerm() {
  const pulse = useSharedValue(0);

  useEffect(() => {
    pulse.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 1200, easing: Easing.out(Easing.quad) }),
        withTiming(0, { duration: 1200, easing: Easing.in(Easing.quad) }),
      ),
      -1,
      false,
    );
  }, [pulse]);

  const pulseStyle = useAnimatedStyle(() => ({
    transform: [{ scale: 1 + pulse.value * 0.8 }],
    opacity: 1 - pulse.value,
  }));

  async function request() {
    try {
      const res = await Location.requestForegroundPermissionsAsync();
      if (!res.granted) {
        Alert.alert('Permission denied', 'You can enable it later in Settings.');
      }
    } catch (e) {
      // ignore on simulators
    } finally {
      router.replace('/screens/AllSet');
    }
  }

  function skip() {
    router.replace('/screens/AllSet');
  }

  return (
    <Screen>
      <View style={{ alignItems: 'flex-end' }}>
        <Header showBack={false} total={6} current={5} />
      </View>

      <View style={styles.center}>
        <View style={styles.mapWrap}>
          <Svg width={260} height={200} viewBox="0 0 260 200">
            {/* Blocks */}
            <Rect x="0" y="0" width="260" height="200" fill="#ecebe5" />
            <G fill="#d8d4cc">
              <Rect x="14" y="14" width="62" height="46" rx="4" />
              <Rect x="90" y="14" width="74" height="46" rx="4" />
              <Rect x="178" y="14" width="68" height="46" rx="4" />
              <Rect x="14" y="78" width="62" height="46" rx="4" />
              <Rect x="90" y="78" width="74" height="46" rx="4" />
              <Rect x="178" y="78" width="68" height="46" rx="4" />
              <Rect x="14" y="142" width="62" height="44" rx="4" />
              <Rect x="90" y="142" width="74" height="44" rx="4" />
              <Rect x="178" y="142" width="68" height="44" rx="4" />
            </G>
            {/* Bike pins */}
            <BikePin cx={40} cy={40} />
            <BikePin cx={210} cy={100} />
            <BikePin cx={120} cy={170} />
            <BikePin cx={200} cy={170} />
          </Svg>

          {/* Pulse + dot in center */}
          <View style={styles.dotWrap} pointerEvents="none">
            <Animated.View style={[styles.pulse, pulseStyle]} />
            <View style={styles.dotOuter}>
              <View style={styles.dot} />
            </View>
          </View>
        </View>

        <View style={styles.permCard}>
          <Text style={styles.permTitle}>Allow "Loop" to use your location?</Text>
          <Text style={styles.permSub}>Used to find nearby bikes and stations.</Text>
          <View style={styles.permBtns}>
            <View style={[styles.permBtn, { backgroundColor: LOOP.border }]}>
              <Text style={styles.permBtnTxtDark}>Once</Text>
            </View>
            <View style={[styles.permBtn, { backgroundColor: LOOP.blue }]}>
              <Text style={styles.permBtnTxtLight}>While using app</Text>
            </View>
          </View>
        </View>
      </View>

      <View style={{ gap: 12 }}>
        <CTA label="Allow location" onPress={request} />
        <CTA label="Not now" variant="ghost" onPress={skip} />
      </View>
    </Screen>
  );
}

function BikePin({ cx, cy }: { cx: number; cy: number }) {
  return (
    <G>
      <Path
        d={`M ${cx} ${cy - 12} C ${cx + 8} ${cy - 12} ${cx + 8} ${cy} ${cx} ${cy + 4} C ${cx - 8} ${cy} ${cx - 8} ${cy - 12} ${cx} ${cy - 12} Z`}
        fill={LOOP.orange}
      />
      <Circle cx={cx} cy={cy - 6} r={3} fill="#fff" />
    </G>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 18 },
  mapWrap: {
    width: 260,
    height: 200,
    borderRadius: 16,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dotWrap: { position: 'absolute', alignItems: 'center', justifyContent: 'center' },
  pulse: {
    position: 'absolute',
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: LOOP.blue,
    opacity: 0.5,
  },
  dotOuter: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dot: { width: 14, height: 14, borderRadius: 7, backgroundColor: LOOP.blue },
  permCard: {
    width: 280,
    backgroundColor: LOOP.white,
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 6 },
    elevation: 3,
  },
  permTitle: { fontSize: 13, fontWeight: '600', textAlign: 'center', color: LOOP.ink },
  permSub: { fontSize: 11, color: LOOP.muted, textAlign: 'center', marginTop: 4 },
  permBtns: { flexDirection: 'row', gap: 8, marginTop: 12 },
  permBtn: {
    flex: 1,
    height: 30,
    borderRadius: 7,
    alignItems: 'center',
    justifyContent: 'center',
  },
  permBtnTxtDark: { fontSize: 13, fontWeight: '600', color: LOOP.ink },
  permBtnTxtLight: { fontSize: 13, fontWeight: '600', color: '#fff' },
});
