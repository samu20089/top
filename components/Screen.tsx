import React, { PropsWithChildren, useEffect } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  TouchableWithoutFeedback,
  Keyboard,
  View,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { LOOP } from '../constants/colors';

type Props = PropsWithChildren<{
  bg?: string;
  noPadding?: boolean;
  noKeyboardAvoid?: boolean;
}>;

export function Screen({ children, bg = LOOP.bg, noPadding, noKeyboardAvoid }: Props) {
  const opacity = useSharedValue(0);
  const ty = useSharedValue(24);

  useEffect(() => {
    opacity.value = withTiming(1, { duration: 340, easing: Easing.out(Easing.quad) });
    ty.value = withTiming(0, { duration: 340, easing: Easing.out(Easing.quad) });
  }, [opacity, ty]);

  const anim = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: ty.value }],
  }));

  const inner = (
    <Animated.View style={[{ flex: 1 }, anim]}>
      <View style={[{ flex: 1 }, !noPadding && styles.padded]}>{children}</View>
    </Animated.View>
  );

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: bg }]} edges={['top', 'bottom']}>
      <StatusBar barStyle="dark-content" />
      {noKeyboardAvoid ? (
        inner
      ) : (
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
            {inner}
          </TouchableWithoutFeedback>
        </KeyboardAvoidingView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  padded: { paddingHorizontal: 24, paddingTop: 8, paddingBottom: 16 },
});
