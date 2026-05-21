import React from 'react';
import { View, Pressable, Text, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { ProgressDots } from './ProgressDots';
import { LOOP } from '../constants/colors';

type Props = {
  showBack?: boolean;
  total?: number;
  current?: number;
};

export function Header({ showBack = true, total, current }: Props) {
  const canGoBack = router.canGoBack();
  return (
    <View style={styles.row}>
      <View style={styles.side}>
        {showBack && canGoBack ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Go back"
            hitSlop={10}
            onPress={() => router.back()}
            style={({ pressed }) => [styles.backBtn, pressed && { opacity: 0.6 }]}
          >
            <Text style={styles.backTxt}>←</Text>
          </Pressable>
        ) : null}
      </View>
      <View style={styles.side}>
        {total && current !== undefined ? (
          <ProgressDots total={total} current={current} />
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 44,
  },
  side: { flexDirection: 'row', alignItems: 'center' },
  backBtn: {
    width: 44,
    height: 44,
    alignItems: 'flex-start',
    justifyContent: 'center',
    marginLeft: -8,
  },
  backTxt: { fontSize: 28, color: LOOP.ink, fontWeight: '400' },
});
