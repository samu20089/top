import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Dimensions, StatusBar } from 'react-native';
import { router } from 'expo-router';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import Svg, { Rect, Circle, G, Path } from 'react-native-svg';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LOOP } from '../../constants/colors';
import { CTA } from '../../components/CTA';
import { LoopWordmark } from '../../components/LoopWordmark';

const { width: SW, height: SH } = Dimensions.get('window');

export default function Welcome() {
  const rot = useSharedValue(0);
  useEffect(() => {
    rot.value = withRepeat(
      withTiming(360, { duration: 12000, easing: Easing.linear }),
      -1,
      false,
    );
  }, [rot]);

  const orbit = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rot.value}deg` }],
  }));

  const topHeight = SH * 0.55;

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" />
      <View style={[styles.top, { height: topHeight }]}>
        <SafeAreaView edges={['top']} style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
          <View style={styles.illustrationWrap}>
            <Svg width={SW * 0.85} height={SW * 0.85} viewBox="0 0 300 300">
              {/* City block */}
              <Rect x="40" y="40" width="220" height="220" rx="18" fill="#2960ff" />
              <Rect x="60" y="60" width="180" height="180" rx="10" fill="#3a72ff" />
              {/* Buildings */}
              <Rect x="76" y="76" width="40" height="60" rx="4" fill="#15439e" />
              <Rect x="124" y="76" width="34" height="48" rx="4" fill="#1a4ab0" />
              <Rect x="166" y="76" width="58" height="64" rx="4" fill="#15439e" />
              <Rect x="76" y="166" width="58" height="58" rx="4" fill="#1a4ab0" />
              <Rect x="142" y="156" width="40" height="68" rx="4" fill="#15439e" />
              <Rect x="190" y="172" width="34" height="52" rx="4" fill="#1a4ab0" />
              {/* Trees */}
              <Circle cx="70" cy="150" r="7" fill="#2da34a" />
              <Circle cx="230" cy="150" r="7" fill="#2da34a" />
              <Circle cx="150" cy="68" r="6" fill="#2da34a" />
              <Circle cx="150" cy="232" r="6" fill="#2da34a" />
            </Svg>
            <Animated.View style={[styles.orbit, orbit]} pointerEvents="none">
              <Svg width={SW * 0.85} height={SW * 0.85} viewBox="0 0 300 300">
                <G>
                  <Bike cx={150} cy={28} />
                  <Bike cx={272} cy={150} />
                  <Bike cx={150} cy={272} />
                  <Bike cx={28} cy={150} />
                </G>
              </Svg>
            </Animated.View>
          </View>
        </SafeAreaView>
      </View>

      <View style={styles.card}>
        <SafeAreaView edges={['bottom']} style={{ paddingHorizontal: 24, paddingBottom: 8 }}>
          <View style={{ alignItems: 'center', marginTop: 28 }}>
            <LoopWordmark size={22} />
          </View>
          <Text style={styles.heading}>Ride the city,{'\n'}effortlessly.</Text>
          <Text style={styles.sub}>
            Unlock any bike in seconds. No key, no cash, no hassle.
          </Text>
          <View style={{ marginTop: 32, gap: 12 }}>
            <CTA label="Get started" onPress={() => router.push('/screens/PhoneEntry')} />
            <CTA
              label="I already have an account"
              variant="ghost"
              onPress={() => router.push('/screens/PhoneEntry')}
            />
          </View>
        </SafeAreaView>
      </View>
    </View>
  );
}

function Bike({ cx, cy }: { cx: number; cy: number }) {
  return (
    <G>
      <Circle cx={cx} cy={cy} r={10} fill={LOOP.white} />
      <Circle cx={cx} cy={cy} r={6} fill={LOOP.orange} />
      <Path
        d={`M ${cx - 6} ${cy} L ${cx + 6} ${cy} M ${cx} ${cy - 6} L ${cx} ${cy + 6}`}
        stroke={LOOP.white}
        strokeWidth={1.2}
      />
    </G>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: LOOP.bg },
  top: { backgroundColor: LOOP.blue, width: '100%', alignItems: 'center', justifyContent: 'center' },
  illustrationWrap: { width: SW * 0.85, height: SW * 0.85, alignItems: 'center', justifyContent: 'center' },
  orbit: { position: 'absolute', width: SW * 0.85, height: SW * 0.85 },
  card: {
    flex: 1,
    backgroundColor: LOOP.bg,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    marginTop: -28,
  },
  heading: {
    fontSize: 32,
    fontWeight: '700',
    letterSpacing: -1,
    color: LOOP.ink,
    marginTop: 20,
    textAlign: 'center',
  },
  sub: {
    fontSize: 16,
    color: LOOP.muted,
    lineHeight: 24,
    marginTop: 10,
    textAlign: 'center',
    paddingHorizontal: 12,
  },
});
