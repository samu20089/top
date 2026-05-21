import React, { useRef, useState } from 'react';
import { View, Text, StyleSheet, TextInput, Pressable } from 'react-native';
import { router } from 'expo-router';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  FadeIn,
  FadeOut,
} from 'react-native-reanimated';
import Svg, { Rect, Path, Circle } from 'react-native-svg';
import { Screen } from '../../components/Screen';
import { Header } from '../../components/Header';
import { CTA } from '../../components/CTA';
import { LOOP } from '../../constants/colors';
import { Store } from '../../store';

type Method = 'card' | 'apple' | null;

export default function Payment() {
  const [method, setMethod] = useState<Method>(null);
  const [cardNumber, setCardNumber] = useState('');
  const [exp, setExp] = useState('');
  const [cvc, setCvc] = useState('');
  const [name, setName] = useState('');
  const [focus, setFocus] = useState<string | null>(null);
  const expRef = useRef<TextInput>(null);
  const cvcRef = useRef<TextInput>(null);
  const nameRef = useRef<TextInput>(null);

  const digits = cardNumber.replace(/\s/g, '');
  const brand: 'visa' | 'mc' | null =
    digits.startsWith('4') ? 'visa' : /^(5[1-5]|2[2-7])/.test(digits) ? 'mc' : null;

  function formatCard(t: string) {
    const d = t.replace(/\D/g, '').slice(0, 19);
    return d.replace(/(.{4})/g, '$1 ').trim();
  }
  function formatExp(t: string) {
    const d = t.replace(/\D/g, '').slice(0, 4);
    if (d.length < 3) return d;
    return `${d.slice(0, 2)}/${d.slice(2)}`;
  }

  const cardValid =
    method === 'apple' ||
    (method === 'card' &&
      digits.length >= 13 &&
      exp.length === 5 &&
      cvc.length >= 3 &&
      name.trim().length > 1);

  function submit() {
    if (!cardValid) return;
    Store.set({
      paymentMethod: method,
      cardLast4: method === 'card' ? digits.slice(-4) : '',
    });
    router.push('/screens/LocationPerm');
  }

  return (
    <Screen>
      <Header total={6} current={4} />
      <Text style={styles.h1}>Add a payment{'\n'}method.</Text>
      <Text style={styles.sub}>You won't be charged until you ride.</Text>

      <View style={{ gap: 12, marginTop: 32 }}>
        <MethodCard
          selected={method === 'card'}
          onPress={() => setMethod('card')}
          label="Debit or credit card"
          icon={<CardIcon />}
        />
        <MethodCard
          selected={method === 'apple'}
          onPress={() => setMethod('apple')}
          label="Apple Pay"
          icon={<AppleIcon />}
        />
      </View>

      {method === 'card' && (
        <Animated.View entering={FadeIn.duration(220)} exiting={FadeOut.duration(160)} style={{ marginTop: 20, gap: 12 }}>
          <View style={[styles.input, focus === 'num' && { borderColor: LOOP.blue }, styles.row]}>
            <TextInput
              value={cardNumber}
              onChangeText={(t) => setCardNumber(formatCard(t))}
              placeholder="Card number"
              placeholderTextColor={LOOP.muted}
              keyboardType="number-pad"
              returnKeyType="next"
              onSubmitEditing={() => expRef.current?.focus()}
              onFocus={() => setFocus('num')}
              onBlur={() => setFocus(null)}
              style={styles.flexInput}
            />
            {brand === 'visa' && <Text style={styles.brand}>VISA</Text>}
            {brand === 'mc' && (
              <Svg width={28} height={18} viewBox="0 0 32 20">
                <Circle cx="12" cy="10" r="8" fill="#eb001b" />
                <Circle cx="20" cy="10" r="8" fill="#f79e1b" opacity={0.85} />
              </Svg>
            )}
          </View>
          <View style={{ flexDirection: 'row', gap: 12 }}>
            <TextInput
              ref={expRef}
              value={exp}
              onChangeText={(t) => setExp(formatExp(t))}
              placeholder="MM/YY"
              placeholderTextColor={LOOP.muted}
              keyboardType="number-pad"
              returnKeyType="next"
              onSubmitEditing={() => cvcRef.current?.focus()}
              onFocus={() => setFocus('exp')}
              onBlur={() => setFocus(null)}
              style={[styles.input, { flex: 1 }, focus === 'exp' && { borderColor: LOOP.blue }]}
            />
            <TextInput
              ref={cvcRef}
              value={cvc}
              onChangeText={(t) => setCvc(t.replace(/\D/g, '').slice(0, 4))}
              placeholder="CVC"
              placeholderTextColor={LOOP.muted}
              keyboardType="number-pad"
              returnKeyType="next"
              onSubmitEditing={() => nameRef.current?.focus()}
              onFocus={() => setFocus('cvc')}
              onBlur={() => setFocus(null)}
              style={[styles.input, { flex: 1 }, focus === 'cvc' && { borderColor: LOOP.blue }]}
              secureTextEntry
            />
          </View>
          <TextInput
            ref={nameRef}
            value={name}
            onChangeText={setName}
            placeholder="Cardholder name"
            placeholderTextColor={LOOP.muted}
            returnKeyType="done"
            autoCapitalize="words"
            onFocus={() => setFocus('name')}
            onBlur={() => setFocus(null)}
            style={[styles.input, focus === 'name' && { borderColor: LOOP.blue }]}
          />
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginTop: 8, gap: 6 }}>
            <Svg width={12} height={12} viewBox="0 0 24 24">
              <Path d="M7 11V8a5 5 0 1 1 10 0v3" stroke={LOOP.muted} strokeWidth="2" fill="none" />
              <Rect x="5" y="11" width="14" height="10" rx="2" fill={LOOP.muted} />
            </Svg>
            <Text style={styles.lockText}>Your card is encrypted end-to-end</Text>
          </View>
        </Animated.View>
      )}

      <View style={{ flex: 1 }} />
      <CTA label="Add payment" onPress={submit} disabled={!cardValid} />
    </Screen>
  );
}

function MethodCard({
  selected,
  onPress,
  label,
  icon,
}: {
  selected: boolean;
  onPress: () => void;
  label: string;
  icon: React.ReactNode;
}) {
  const v = useSharedValue(selected ? 1 : 0);
  React.useEffect(() => {
    v.value = withTiming(selected ? 1 : 0, { duration: 200 });
  }, [selected, v]);
  const anim = useAnimatedStyle(() => ({
    borderColor: v.value > 0.5 ? LOOP.blue : LOOP.border,
    backgroundColor: v.value > 0.5 ? 'rgba(30,79,255,0.03)' : LOOP.white,
  }));
  return (
    <Pressable onPress={onPress} accessibilityRole="radio" accessibilityState={{ selected }}>
      <Animated.View style={[styles.method, anim]}>
        <View style={{ width: 40, alignItems: 'center' }}>{icon}</View>
        <Text style={styles.methodLabel}>{label}</Text>
        <View style={[styles.radio, selected && { borderColor: LOOP.blue }]}>
          {selected && <View style={styles.radioInner} />}
        </View>
      </Animated.View>
    </Pressable>
  );
}

function CardIcon() {
  return (
    <Svg width={28} height={20} viewBox="0 0 32 22">
      <Rect x="1" y="1" width="30" height="20" rx="3" fill={LOOP.blue} />
      <Rect x="1" y="6" width="30" height="4" fill="#0a35cc" />
      <Rect x="4" y="14" width="8" height="3" rx="1" fill="#fff" />
    </Svg>
  );
}
function AppleIcon() {
  return (
    <Svg width={26} height={22} viewBox="0 0 24 24">
      <Path
        d="M16.8 12.6c0-2.6 2.1-3.8 2.2-3.9-1.2-1.7-3-2-3.7-2-1.6-.2-3 .9-3.8.9-.8 0-2-.9-3.3-.9-1.7 0-3.3 1-4.2 2.5-1.8 3.1-.5 7.7 1.3 10.2.9 1.2 1.9 2.6 3.2 2.5 1.3-.05 1.8-.83 3.4-.83 1.6 0 2 .83 3.4.8 1.4-.02 2.3-1.25 3.1-2.48.96-1.4 1.36-2.78 1.38-2.85-.03-.02-2.66-1.02-2.7-4.05zM14.6 4.6c.7-.85 1.2-2.02 1.07-3.2-1.03.04-2.28.68-3 1.52-.65.75-1.22 1.96-1.07 3.1 1.15.1 2.32-.58 3-1.42z"
        fill={LOOP.ink}
      />
    </Svg>
  );
}

const styles = StyleSheet.create({
  h1: { fontSize: 30, fontWeight: '700', color: LOOP.ink, marginTop: 32, letterSpacing: -0.7 },
  sub: { fontSize: 15, color: LOOP.muted, marginTop: 8 },
  method: {
    height: 64,
    borderRadius: 12,
    borderWidth: 1.5,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    gap: 12,
  },
  methodLabel: { flex: 1, fontSize: 16, fontWeight: '500', color: LOOP.ink },
  radio: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: LOOP.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioInner: { width: 10, height: 10, borderRadius: 5, backgroundColor: LOOP.blue },
  input: {
    height: 52,
    borderWidth: 1.5,
    borderColor: LOOP.border,
    borderRadius: 10,
    paddingHorizontal: 14,
    fontSize: 16,
    color: LOOP.ink,
    backgroundColor: LOOP.white,
  },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  flexInput: { flex: 1, fontSize: 16, color: LOOP.ink, height: '100%' },
  brand: { fontWeight: '900', color: '#1a1f71', fontStyle: 'italic' },
  lockText: { fontSize: 12, color: LOOP.muted },
});
