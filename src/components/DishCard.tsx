import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { formatUZS } from '@/services/bookingEngine';
import { colors, radii } from '@/theme/colors';
import type { MenuItem } from '@/types/models';

interface Props {
  dish: MenuItem;
  cartQty?: number;
  onPress: () => void;
  onQuickAdd: () => void;
}

export function DishCard({ dish, cartQty = 0, onPress, onQuickAdd }: Props) {
  return (
    <Pressable onPress={onPress} style={styles.card}>
      <Image source={dish.image} style={styles.thumb} resizeMode="cover" />
      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>
          {dish.name}
        </Text>
        <Text style={styles.meta}>
          {dish.category} • Prep {dish.prepTimeMins} min
        </Text>
        <Text style={styles.price}>{formatUZS(dish.priceUZS)}</Text>
      </View>
      <Pressable onPress={onQuickAdd} style={styles.addBtn}>
        <Text style={styles.addText}>{cartQty > 0 ? `+ (${cartQty})` : '+ Add'}</Text>
      </Pressable>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: radii.md,
    padding: 10,
    marginBottom: 10,
  },
  thumb: {
    width: 72,
    height: 58,
    borderRadius: radii.sm,
    backgroundColor: colors.creamDark,
  },
  info: { flex: 1, marginLeft: 12, marginRight: 8 },
  name: { fontSize: 15, fontWeight: '700', color: colors.espresso },
  meta: { fontSize: 12, color: colors.textMuted, marginTop: 2 },
  price: { fontSize: 13, fontWeight: '700', color: colors.terracotta, marginTop: 4 },
  addBtn: {
    backgroundColor: colors.saffron,
    paddingVertical: 8,
    paddingHorizontal: 11,
    borderRadius: radii.sm,
  },
  addText: { color: colors.cream, fontSize: 12, fontWeight: '700' },
});
