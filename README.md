# Loop — bike-sharing onboarding

React Native (Expo SDK 51) onboarding flow for **Loop**, a bike-sharing app.
7 screens, iOS-style design.

## Run

```bash
npm install
npx expo start
```

Press `i` for iOS simulator, `a` for Android, or scan the QR with Expo Go.

## Flow

`Welcome → PhoneEntry → VerifyCode → Profile → Payment → LocationPerm → AllSet`

## Stack

- Expo Router (file-based)
- react-native-reanimated (entrance, ring draw, pulses, press scale)
- react-native-svg (wordmark wheels, illustrations, icons)
- expo-location, expo-image-picker
- TypeScript strict, prettier + eslint
