import React, { useRef, useState } from 'react';
import { View, Text, StyleSheet, TextInput, Pressable, Image, Alert } from 'react-native';
import { router } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import Svg, { Path, Circle } from 'react-native-svg';
import { Screen } from '../../components/Screen';
import { Header } from '../../components/Header';
import { CTA } from '../../components/CTA';
import { LOOP } from '../../constants/colors';
import { Store } from '../../store';

export default function Profile() {
  const s = Store.get();
  const [firstName, setFirstName] = useState(s.firstName);
  const [lastName, setLastName] = useState(s.lastName);
  const [email, setEmail] = useState(s.email);
  const [avatar, setAvatar] = useState<string | null>(s.avatarUri);
  const [focus, setFocus] = useState<'first' | 'last' | 'email' | null>(null);

  const lastRef = useRef<TextInput>(null);
  const emailRef = useRef<TextInput>(null);

  const initials = `${firstName[0] ?? ''}${lastName[0] ?? ''}`.toUpperCase();
  const valid = firstName.trim().length > 0 && /\S+@\S+\.\S+/.test(email);

  async function pickAvatar() {
    try {
      const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!perm.granted) {
        Alert.alert('Permission needed', 'Please allow access to your photos.');
        return;
      }
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.7,
      });
      if (!result.canceled && result.assets[0]) {
        setAvatar(result.assets[0].uri);
      }
    } catch (e) {
      Alert.alert('Error', 'Could not open image picker.');
    }
  }

  function submit() {
    if (!valid) return;
    Store.set({ firstName, lastName, email, avatarUri: avatar });
    router.push('/screens/Payment');
  }

  return (
    <Screen>
      <Header total={6} current={3} />
      <Text style={styles.h1}>Nice! Now tell{'\n'}us who you are.</Text>

      <View style={styles.avatarWrap}>
        <Pressable onPress={pickAvatar} accessibilityRole="button" accessibilityLabel="Pick avatar">
          <View style={styles.avatar}>
            {avatar ? (
              <Image source={{ uri: avatar }} style={styles.avatarImg} />
            ) : (
              <Text style={styles.initials}>{initials || '👤'}</Text>
            )}
            <View style={styles.cameraBadge}>
              <Svg width={16} height={16} viewBox="0 0 24 24">
                <Path
                  d="M4 8a2 2 0 0 1 2-2h2l1.2-1.6A1 1 0 0 1 10 4h4a1 1 0 0 1 .8.4L16 6h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8z"
                  fill="#fff"
                />
                <Circle cx="12" cy="13" r="3.2" fill={LOOP.orange} stroke="#fff" strokeWidth="1.4" />
              </Svg>
            </View>
          </View>
        </Pressable>
      </View>

      <View style={{ gap: 12, marginTop: 28 }}>
        <TextInput
          value={firstName}
          onChangeText={setFirstName}
          placeholder="First name"
          placeholderTextColor={LOOP.muted}
          returnKeyType="next"
          onSubmitEditing={() => lastRef.current?.focus()}
          onFocus={() => setFocus('first')}
          onBlur={() => setFocus(null)}
          style={[styles.input, focus === 'first' && { borderColor: LOOP.blue }]}
        />
        <TextInput
          ref={lastRef}
          value={lastName}
          onChangeText={setLastName}
          placeholder="Last name"
          placeholderTextColor={LOOP.muted}
          returnKeyType="next"
          onSubmitEditing={() => emailRef.current?.focus()}
          onFocus={() => setFocus('last')}
          onBlur={() => setFocus(null)}
          style={[styles.input, focus === 'last' && { borderColor: LOOP.blue }]}
        />
        <TextInput
          ref={emailRef}
          value={email}
          onChangeText={setEmail}
          placeholder="Email address"
          placeholderTextColor={LOOP.muted}
          keyboardType="email-address"
          autoCapitalize="none"
          autoComplete="email"
          returnKeyType="done"
          onSubmitEditing={submit}
          onFocus={() => setFocus('email')}
          onBlur={() => setFocus(null)}
          style={[styles.input, focus === 'email' && { borderColor: LOOP.blue }]}
        />
      </View>

      <View style={{ flex: 1 }} />
      <CTA label="Continue" onPress={submit} disabled={!valid} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  h1: { fontSize: 30, fontWeight: '700', color: LOOP.ink, marginTop: 32, letterSpacing: -0.7 },
  avatarWrap: { alignItems: 'center', marginTop: 32 },
  avatar: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: LOOP.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarImg: { width: 88, height: 88, borderRadius: 44 },
  initials: { fontSize: 30, fontWeight: '700', color: LOOP.muted },
  cameraBadge: {
    position: 'absolute',
    right: -2,
    bottom: -2,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: LOOP.orange,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: LOOP.bg,
  },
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
});
