import React from 'react';
import { View, StyleSheet } from 'react-native';
import Animated, {
  useAnimatedStyle,
  withTiming,
  useSharedValue,
  useDerivedValue,
} from 'react-native-reanimated';
import { LOOP } from '../constants/colors';

export function ProgressDots({ total, current }: { total: number; current: number }) {
  return (
    <View style={styles.row}>
      {Array.from({ length: total }).map((_, i) => (
        <Dot key={i} active={i < current} />
      ))}
    </View>
  );
}

function Dot({ active }: { active: boolean }) {
  const v = useSharedValue(active ? 1 : 0);
  React.useEffect(() => {
    v.value = withTiming(active ? 1 : 0, { duration: 240 });
  }, [active, v]);
  const style = useAnimatedStyle(() => {
    const t = v.value;
    return {
      backgroundColor: t > 0.5 ? LOOP.orange : LOOP.border,
      width: 8 + t * 10,
    };
  });
  return <Animated.View style={[styles.dot, style]} />;
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  dot: { height: 8, borderRadius: 4, backgroundColor: LOOP.border },
});
