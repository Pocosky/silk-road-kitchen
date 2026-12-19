import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, radii } from '@/theme/colors';

type Tone = 'success' | 'warn' | 'danger' | 'info' | 'neutral';

interface Props {
  label: string;
  tone?: Tone;
}

const toneStyles: Record<Tone, { bg: string; fg: string }> = {
  success: { bg: colors.successBg, fg: colors.success },
  warn: { bg: colors.warnBg, fg: colors.terracotta },
  danger: { bg: colors.dangerBg, fg: colors.danger },
  info: { bg: colors.infoBg, fg: colors.info },
  neutral: { bg: colors.creamDark, fg: colors.textMuted },
};

export function StatusBadge({ label, tone = 'neutral' }: Props) {
  const palette = toneStyles[tone];
  return (
    <View style={[styles.badge, { backgroundColor: palette.bg }]}>
      <Text style={[styles.text, { color: palette.fg }]}>{label.toUpperCase()}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radii.pill,
    alignSelf: 'flex-start',
  },
  text: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.4,
  },
});
