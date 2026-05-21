import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  Pressable,
  Modal,
  FlatList,
} from 'react-native';
import { router } from 'expo-router';
import { Screen } from '../../components/Screen';
import { Header } from '../../components/Header';
import { CTA } from '../../components/CTA';
import { LOOP } from '../../constants/colors';
import { Store } from '../../store';

type Country = { code: string; flag: string; dial: string; name: string };

const COUNTRIES: Country[] = [
  { code: 'IT', flag: '🇮🇹', dial: '+39', name: 'Italy' },
  { code: 'US', flag: '🇺🇸', dial: '+1', name: 'United States' },
  { code: 'GB', flag: '🇬🇧', dial: '+44', name: 'United Kingdom' },
  { code: 'FR', flag: '🇫🇷', dial: '+33', name: 'France' },
  { code: 'DE', flag: '🇩🇪', dial: '+49', name: 'Germany' },
  { code: 'ES', flag: '🇪🇸', dial: '+34', name: 'Spain' },
];

export default function PhoneEntry() {
  const s = Store.get();
  const [country, setCountry] = useState<Country>({
    code: s.countryCode,
    flag: s.countryFlag,
    dial: s.dialCode,
    name: 'Italy',
  });
  const [phone, setPhone] = useState(s.phone);
  const [focused, setFocused] = useState(false);
  const [pickerOpen, setPickerOpen] = useState(false);
  const inputRef = useRef<TextInput>(null);

  const valid = phone.replace(/\D/g, '').length >= 6;

  function submit() {
    if (!valid) return;
    Store.set({
      countryCode: country.code,
      countryFlag: country.flag,
      dialCode: country.dial,
      phone,
    });
    router.push('/screens/VerifyCode');
  }

  return (
    <Screen>
      <Header total={6} current={1} />
      <Text style={styles.h1}>What's your{'\n'}number?</Text>
      <Text style={styles.sub}>We'll send you a one-time code to verify.</Text>

      <View style={styles.row}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Select country"
          onPress={() => setPickerOpen(true)}
          style={({ pressed }) => [styles.flagPill, pressed && { opacity: 0.7 }]}
        >
          <Text style={{ fontSize: 18 }}>{country.flag}</Text>
          <Text style={styles.dial}>{country.dial}</Text>
          <Text style={styles.caret}>▾</Text>
        </Pressable>

        <TextInput
          ref={inputRef}
          value={phone}
          onChangeText={(t) => setPhone(t.replace(/[^0-9 ]/g, ''))}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          keyboardType="phone-pad"
          autoFocus
          placeholder="333 123 4502"
          placeholderTextColor={LOOP.muted}
          returnKeyType="done"
          onSubmitEditing={submit}
          style={[styles.input, focused && { borderColor: LOOP.blue }]}
        />
      </View>

      <View style={{ flex: 1 }} />

      <CTA label="Send code" onPress={submit} disabled={!valid} />
      <Text style={styles.legal}>
        By continuing you agree to our Terms & Privacy Policy.
      </Text>

      <Modal
        transparent
        animationType="fade"
        visible={pickerOpen}
        onRequestClose={() => setPickerOpen(false)}
      >
        <Pressable style={styles.modalBg} onPress={() => setPickerOpen(false)}>
          <Pressable style={styles.sheet} onPress={() => {}}>
            <View style={styles.handle} />
            <Text style={styles.sheetTitle}>Select country</Text>
            <FlatList
              data={COUNTRIES}
              keyExtractor={(c) => c.code}
              renderItem={({ item }) => (
                <Pressable
                  onPress={() => {
                    setCountry(item);
                    setPickerOpen(false);
                  }}
                  style={({ pressed }) => [styles.countryRow, pressed && { opacity: 0.6 }]}
                >
                  <Text style={{ fontSize: 22 }}>{item.flag}</Text>
                  <Text style={styles.countryName}>{item.name}</Text>
                  <Text style={styles.countryDial}>{item.dial}</Text>
                </Pressable>
              )}
            />
          </Pressable>
        </Pressable>
      </Modal>
    </Screen>
  );
}

const styles = StyleSheet.create({
  h1: { fontSize: 30, fontWeight: '700', color: LOOP.ink, marginTop: 32, letterSpacing: -0.7 },
  sub: { fontSize: 15, color: LOOP.muted, marginTop: 8 },
  row: { flexDirection: 'row', gap: 10, marginTop: 40 },
  flagPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: LOOP.pill,
    borderRadius: 10,
    height: 52,
    paddingHorizontal: 14,
    gap: 6,
  },
  dial: { fontSize: 16, fontWeight: '600', color: LOOP.ink },
  caret: { color: LOOP.muted, marginLeft: 2 },
  input: {
    flex: 1,
    height: 52,
    borderWidth: 1.5,
    borderColor: LOOP.border,
    borderRadius: 10,
    paddingHorizontal: 14,
    fontSize: 17,
    color: LOOP.ink,
    backgroundColor: LOOP.white,
  },
  legal: {
    textAlign: 'center',
    color: LOOP.muted,
    fontSize: 12,
    marginTop: 12,
    paddingHorizontal: 20,
  },
  modalBg: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.35)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: LOOP.white,
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
    paddingHorizontal: 16,
    paddingBottom: 28,
    paddingTop: 8,
    maxHeight: '70%',
  },
  handle: {
    width: 40,
    height: 4,
    backgroundColor: LOOP.border,
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: 8,
  },
  sheetTitle: { fontSize: 17, fontWeight: '700', marginVertical: 12, color: LOOP.ink },
  countryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    gap: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: LOOP.border,
  },
  countryName: { fontSize: 16, color: LOOP.ink, flex: 1 },
  countryDial: { fontSize: 15, color: LOOP.muted },
});
