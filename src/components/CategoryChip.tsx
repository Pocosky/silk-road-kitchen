import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { colors, radii } from '@/theme/colors';

interface Props {
  label: string;
  active: boolean;
  onPress: () => void;
}

export function CategoryChip({ label, active, onPress }: Props) {
  return (
    <Pressable
      onPress={onPress}
      style={[styles.chip, active ? styles.active : styles.inactive]}
    >
      <Text style={[styles.text, active ? styles.textActive : styles.textInactive]}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: radii.pill,
    borderWidth: 1.5,
    marginRight: 8,
  },
  active: { backgroundColor: colors.terracotta, borderColor: colors.terracotta },
  inactive: { backgroundColor: colors.card, borderColor: colors.border },
  text: { fontSize: 13, fontWeight: '600' },
  textActive: { color: colors.cream },
  textInactive: { color: colors.espresso },
});
