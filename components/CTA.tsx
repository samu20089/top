import React from 'react';
import { Pressable, Text, StyleSheet, ViewStyle } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import { LOOP } from '../constants/colors';

type Props = {
  label: string;
  onPress?: () => void;
  variant?: 'blue' | 'ghost';
  disabled?: boolean;
  style?: ViewStyle;
};

export function CTA({ label, onPress, variant = 'blue', disabled, style }: Props) {
  const scale = useSharedValue(1);
  const anim = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

  const isBlue = variant === 'blue';

  return (
    <Animated.View style={[anim, style]}>
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ disabled: !!disabled }}
        disabled={disabled}
        onPressIn={() => {
          scale.value = withSpring(0.97, { damping: 20, stiffness: 300 });
        }}
        onPressOut={() => {
          scale.value = withSpring(1, { damping: 20, stiffness: 300 });
        }}
        onPress={onPress}
        style={({ pressed }) => [
          styles.base,
          isBlue ? styles.blue : styles.ghost,
          disabled && styles.disabled,
          pressed && { opacity: 0.9 },
        ]}
      >
        <Text style={[styles.label, isBlue ? styles.labelBlue : styles.labelGhost]}>
          {label}
        </Text>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  base: {
    height: 52,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 18,
  },
  blue: {
    backgroundColor: LOOP.blue,
  },
  ghost: {
    backgroundColor: 'transparent',
    borderWidth: 1.5,
    borderColor: LOOP.blue,
  },
  disabled: { opacity: 0.5 },
  label: { fontSize: 16, fontWeight: '700', letterSpacing: -0.2 },
  labelBlue: { color: LOOP.white },
  labelGhost: { color: LOOP.blue },
});
