import React, { useEffect, useRef, useState } from 'react';
import { View, Text, StyleSheet, TextInput, Pressable } from 'react-native';
import { router } from 'expo-router';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
} from 'react-native-reanimated';
import { Screen } from '../../components/Screen';
import { Header } from '../../components/Header';
import { CTA } from '../../components/CTA';
import { LOOP } from '../../constants/colors';
import { Store } from '../../store';

const LEN = 6;

export default function VerifyCode() {
  const s = Store.get();
  const [code, setCode] = useState('');
  const [focused, setFocused] = useState(false);
  const inputRef = useRef<TextInput>(null);
  const [secondsLeft, setSecondsLeft] = useState(30);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const t = setInterval(() => setSecondsLeft((x) => Math.max(0, x - 1)), 1000);
    return () => clearInterval(t);
  }, [secondsLeft]);

  useEffect(() => {
    const t = setTimeout(() => inputRef.current?.focus(), 250);
    return () => clearTimeout(t);
  }, []);

  function verify() {
    if (code.length !== LEN) return;
    router.push('/screens/Profile');
  }

  useEffect(() => {
    if (code.length === LEN) verify();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [code]);

  const maskedPhone = s.phone
    ? `${s.dialCode} ${s.phone.slice(0, 3)} ••• ••${s.phone.slice(-2) || '02'}`
    : `${s.dialCode} 333 ••• ••02`;

  const sec = secondsLeft.toString().padStart(2, '0');

  return (
    <Screen>
      <Header total={6} current={2} />
      <Text style={styles.h1}>Enter the code</Text>
      <Text style={styles.sub}>Sent to {maskedPhone}</Text>

      <Pressable onPress={() => inputRef.current?.focus()} style={styles.otpRow}>
        {Array.from({ length: LEN }).map((_, i) => (
          <OtpBox
            key={i}
            char={code[i]}
            focused={focused && i === code.length}
          />
        ))}
      </Pressable>

      <TextInput
        ref={inputRef}
        value={code}
        onChangeText={(t) => setCode(t.replace(/\D/g, '').slice(0, LEN))}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        keyboardType="number-pad"
        maxLength={LEN}
        style={styles.hidden}
        autoFocus
        textContentType="oneTimeCode"
      />

      <View style={styles.resendRow}>
        <Text style={styles.resendMuted}>Didn't receive it? </Text>
        {secondsLeft > 0 ? (
          <Text style={styles.resendMuted}>Resend in 0:{sec}</Text>
        ) : (
          <Pressable
            onPress={() => {
              setSecondsLeft(30);
            }}
          >
            <Text style={styles.resendLink}>Resend</Text>
          </Pressable>
        )}
      </View>

      <View style={{ flex: 1 }} />

      <CTA label="Verify" onPress={verify} disabled={code.length !== LEN} />
    </Screen>
  );
}

function OtpBox({ char, focused }: { char?: string; focused: boolean }) {
  const scale = useSharedValue(1);
  useEffect(() => {
    scale.value = withTiming(focused ? 1.04 : 1, { duration: 160 });
  }, [focused, scale]);
  const anim = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));
  const filled = !!char;
  return (
    <Animated.View
      style={[
        styles.box,
        focused && { borderColor: LOOP.blue },
        filled && { backgroundColor: 'rgba(30,79,255,0.06)' },
        anim,
      ]}
    >
      <Text style={styles.boxText}>{char ?? ''}</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  h1: { fontSize: 30, fontWeight: '700', color: LOOP.ink, marginTop: 32, letterSpacing: -0.7 },
  sub: { fontSize: 15, color: LOOP.muted, marginTop: 8 },
  otpRow: { flexDirection: 'row', gap: 10, marginTop: 40, justifyContent: 'space-between' },
  box: {
    width: 44,
    height: 52,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: LOOP.border,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: LOOP.white,
  },
  boxText: { fontSize: 22, fontWeight: '700', color: LOOP.ink },
  hidden: { position: 'absolute', opacity: 0, height: 1, width: 1 },
  resendRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 24,
  },
  resendMuted: { color: LOOP.muted, fontSize: 14 },
  resendLink: { color: LOOP.blue, fontWeight: '600', fontSize: 14 },
});
