import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, radii } from '@/theme/colors';
import { PrimaryButton } from './PrimaryButton';

interface Props {
  title: string;
  subtitle: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function EmptyState({ title, subtitle, actionLabel, onAction }: Props) {
  return (
    <View style={styles.box}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>{subtitle}</Text>
      {actionLabel && onAction ? (
        <PrimaryButton label={actionLabel} onPress={onAction} style={styles.btn} />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    backgroundColor: colors.card,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: radii.lg,
    padding: 24,
    alignItems: 'center',
    marginTop: 12,
  },
  title: { fontSize: 16, fontWeight: '700', color: colors.espresso, marginBottom: 6 },
  subtitle: { fontSize: 13, color: colors.textMuted, textAlign: 'center', lineHeight: 19 },
  btn: { marginTop: 14, alignSelf: 'stretch' },
});
