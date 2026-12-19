import React from 'react';
import { Pressable, StyleSheet, Text, type ViewStyle } from 'react-native';
import { colors, radii } from '@/theme/colors';

interface Props {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'danger';
  size?: 'lg' | 'sm';
  disabled?: boolean;
  style?: ViewStyle;
}

export function PrimaryButton({
  label,
  onPress,
  variant = 'primary',
  size = 'lg',
  disabled = false,
  style,
}: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.base,
        size === 'lg' ? styles.sizeLg : styles.sizeSm,
        variant === 'primary' && styles.primary,
        variant === 'secondary' && styles.secondary,
        variant === 'outline' && styles.outline,
        variant === 'danger' && styles.danger,
        disabled && styles.disabled,
        pressed && !disabled && styles.pressed,
        style,
      ]}
    >
      <Text
        style={[
          styles.label,
          size === 'lg' ? styles.labelLg : styles.labelSm,
          variant === 'outline' && styles.labelOutline,
          variant === 'danger' && styles.labelDanger,
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sizeLg: {
    minHeight: 56,
    paddingVertical: 14,
    paddingHorizontal: 18,
  },
  sizeSm: {
    minHeight: 42,
    paddingVertical: 9,
    paddingHorizontal: 14,
  },
  primary: { backgroundColor: colors.terracotta },
  secondary: { backgroundColor: colors.saffron },
  outline: {
    backgroundColor: colors.card,
    borderWidth: 1.5,
    borderColor: colors.border,
  },
  danger: {
    backgroundColor: colors.dangerBg,
    borderWidth: 1,
    borderColor: colors.danger,
  },
  disabled: { opacity: 0.45 },
  pressed: { opacity: 0.85 },
  label: { color: colors.cream, fontWeight: '700' },
  labelLg: { fontSize: 18 },
  labelSm: { fontSize: 13 },
  labelOutline: { color: colors.espresso },
  labelDanger: { color: colors.danger },
});
