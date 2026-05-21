import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Circle, Line } from 'react-native-svg';
import { LOOP } from '../constants/colors';

export function LoopWordmark({ size = 22, color = LOOP.ink }: { size?: number; color?: string }) {
  const wheel = size * 1.05;
  return (
    <View style={styles.row}>
      <Text style={[styles.text, { fontSize: size, color }]}>l</Text>
      <Wheel size={wheel} color={color} />
      <Wheel size={wheel} color={color} />
      <Text style={[styles.text, { fontSize: size, color }]}>p</Text>
    </View>
  );
}

function Wheel({ size, color }: { size: number; color: string }) {
  const r = size / 2 - 2;
  const c = size / 2;
  return (
    <View style={{ width: size, height: size, marginHorizontal: 0.5 }}>
      <Svg width={size} height={size}>
        <Circle cx={c} cy={c} r={r} stroke={color} strokeWidth={2.2} fill="none" />
        <Circle cx={c} cy={c} r={2} fill={color} />
        <Line x1={c} y1={c - r} x2={c} y2={c + r} stroke={color} strokeWidth={1.2} />
        <Line x1={c - r} y1={c} x2={c + r} y2={c} stroke={color} strokeWidth={1.2} />
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center' },
  text: { fontWeight: '800', letterSpacing: -1.2, lineHeight: undefined },
});
