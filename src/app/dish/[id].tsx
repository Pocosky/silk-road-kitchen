import React, { useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { EmptyState } from '@/components/EmptyState';
import { PrimaryButton } from '@/components/PrimaryButton';
import { QuantityStepper } from '@/components/QuantityStepper';
import { StatusBadge } from '@/components/StatusBadge';
import { useBookings } from '@/context/BookingContext';
import { getDishById } from '@/data/menu';
import { formatUZS } from '@/services/bookingEngine';
import { colors, radii } from '@/theme/colors';

export default function DishDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { addToCart } = useBookings();
  const [qty, setQty] = useState(1);

  const dish = id ? getDishById(String(id)) : undefined;

  if (!dish) {
    return (
      <View style={styles.fallback}>
        <EmptyState
          title="Dish not found"
          subtitle="This menu item may have been removed."
          actionLabel="Back to Menu"
          onAction={() => router.back()}
        />
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <Image source={dish.image} style={styles.hero} resizeMode="cover" />

        <Text style={styles.name}>{dish.name}</Text>
        <View style={styles.badges}>
          <StatusBadge label={`Prep: ${dish.prepTimeMins} min`} tone="warn" />
          <StatusBadge label={dish.category} tone="info" />
          {dish.isSignature ? <StatusBadge label="Signature" tone="success" /> : null}
        </View>

        <Text style={styles.price}>{formatUZS(dish.priceUZS)}</Text>
        <Text style={styles.desc}>{dish.description}</Text>

        <Text style={styles.subHeading}>Ingredients</Text>
        <View style={styles.ingWrap}>
          {dish.ingredients.map((ing) => (
            <View key={ing} style={styles.ingPill}>
              <Text style={styles.ingText}>{ing}</Text>
            </View>
          ))}
        </View>
      </ScrollView>

      <View style={styles.bottomBar}>
        <QuantityStepper value={qty} onChange={setQty} min={1} max={15} />
        <PrimaryButton
          label={`Add • ${formatUZS(dish.priceUZS * qty)}`}
          onPress={() => {
            addToCart(dish.id, qty);
            router.back();
          }}
          style={styles.addBtn}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.cream },
  fallback: { flex: 1, padding: 16, backgroundColor: colors.cream },
  content: { padding: 16, paddingBottom: 100 },
  hero: {
    width: '100%',
    height: 240,
    borderRadius: radii.lg,
    backgroundColor: colors.creamDark,
    marginBottom: 16,
  },
  name: { fontSize: 24, fontWeight: '800', color: colors.espresso },
  badges: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 10 },
  price: { fontSize: 22, fontWeight: '800', color: colors.terracotta, marginTop: 14 },
  desc: { fontSize: 14, color: colors.textMuted, lineHeight: 21, marginTop: 10 },
  subHeading: { fontSize: 15, fontWeight: '700', color: colors.espresso, marginTop: 20, marginBottom: 10 },
  ingWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  ingPill: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.sm,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  ingText: { fontSize: 12, color: colors.espresso, fontWeight: '600' },
  bottomBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    backgroundColor: colors.card,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  addBtn: { flex: 1 },
});
