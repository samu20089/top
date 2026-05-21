import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import { router } from 'expo-router';
import Animated, {
  useSharedValue,
  useAnimatedProps,
  withSpring,
  withDelay,
  withTiming,
  useAnimatedStyle,
} from 'react-native-reanimated';
import Svg, { Circle, Path, Line, G } from 'react-native-svg';
import { Screen } from '../../components/Screen';
import { CTA } from '../../components/CTA';
import { LoopWordmark } from '../../components/LoopWordmark';
import { LOOP } from '../../constants/colors';
import { Store } from '../../store';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);
const RADIUS = 100;
const CIRC = 2 * Math.PI * RADIUS;

export default function AllSet() {
  const firstName = Store.get().firstName || 'rider';

  const offset = useSharedValue(CIRC);
  const badgeScale = useSharedValue(0);

  useEffect(() => {
    offset.value = withSpring(0, { damping: 18, stiffness: 80 });
    badgeScale.value = withDelay(450, withSpring(1, { damping: 12, stiffness: 140 }));
  }, [offset, badgeScale]);

  const ringProps = useAnimatedProps(() => ({
    strokeDashoffset: offset.value,
  }));

  const badgeStyle = useAnimatedStyle(() => ({
    transform: [{ scale: badgeScale.value }],
  }));

  return (
    <Screen noKeyboardAvoid>
      <View style={{ alignItems: 'center', marginTop: 30 }}>
        <LoopWordmark size={22} />
      </View>

      <View style={styles.center}>
        <View style={styles.wheelWrap}>
          <Svg width={240} height={240} viewBox="-120 -120 240 240">
            {/* Outer animated ring */}
            <AnimatedCircle
              cx={0}
              cy={0}
              r={RADIUS}
              stroke={LOOP.orange}
              strokeWidth={8}
              fill="none"
              strokeDasharray={CIRC}
              strokeLinecap="round"
              animatedProps={ringProps}
              transform="rotate(-90)"
            />
            {/* Inner hub + spokes */}
            <G stroke={LOOP.ink} strokeWidth={4} strokeLinecap="round">
              <Line x1={0} y1={-70} x2={0} y2={70} />
              <Line x1={-70} y1={0} x2={70} y2={0} />
              <Line x1={-49} y1={-49} x2={49} y2={49} />
              <Line x1={-49} y1={49} x2={49} y2={-49} />
            </G>
            <Circle cx={0} cy={0} r={10} fill={LOOP.ink} />
          </Svg>

          <Animated.View style={[styles.badge, badgeStyle]}>
            <Svg width={26} height={26} viewBox="0 0 24 24">
              <Path
                d="M5 12l4 4 10-10"
                stroke="#fff"
                strokeWidth={3}
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
            </Svg>
          </Animated.View>
        </View>

        <Text style={styles.h1}>You're in, {firstName}.</Text>
        <Text style={styles.sub}>
          Your first 30 minutes are on us. Scan the QR on any bike to unlock.
        </Text>
      </View>

      <View style={{ gap: 12 }}>
        <CTA
          label="Find a bike near me"
          onPress={() => Alert.alert('Welcome to Loop!', 'Main app would open here.')}
        />
        <CTA
          label="Explore the map first"
          variant="ghost"
          onPress={() => Alert.alert('Map', 'The map screen is the next step.')}
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  wheelWrap: { width: 240, height: 240, alignItems: 'center', justifyContent: 'center' },
  badge: {
    position: 'absolute',
    top: 12,
    right: 16,
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: LOOP.blue,
    borderWidth: 4,
    borderColor: LOOP.bg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  h1: {
    fontSize: 34,
    fontWeight: '700',
    letterSpacing: -1.2,
    textAlign: 'center',
    color: LOOP.ink,
    marginTop: 30,
  },
  sub: {
    fontSize: 16,
    color: LOOP.muted,
    lineHeight: 23,
    textAlign: 'center',
    marginTop: 12,
    maxWidth: 300,
  },
});
