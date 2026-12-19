import React, { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, TextInput, View } from 'react-native';
import { useRouter } from 'expo-router';
import { CategoryChip } from '@/components/CategoryChip';
import { DishCard } from '@/components/DishCard';
import { EmptyState } from '@/components/EmptyState';
import { PrimaryButton } from '@/components/PrimaryButton';
import { useBookings } from '@/context/BookingContext';
import { MENU_CATEGORIES, MENU_ITEMS } from '@/data/menu';
import { calcPreOrderSummary, formatUZS } from '@/services/bookingEngine';
import { colors, radii } from '@/theme/colors';
import type { MenuCategory } from '@/types/models';

export default function MenuScreen() {
  const router = useRouter();
  const { cart, cartCount, draft, addToCart } = useBookings();
  const [selectedCategory, setSelectedCategory] = useState<'All' | MenuCategory>('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MENU_ITEMS.filter((dish) => {
      const catOk = selectedCategory === 'All' || dish.category === selectedCategory;
      const searchOk =
        !q ||
        dish.name.toLowerCase().includes(q) ||
        dish.description.toLowerCase().includes(q) ||
        dish.category.toLowerCase().includes(q);
      return catOk && searchOk;
    });
  }, [query, selectedCategory]);

  const summary = useMemo(
    () => calcPreOrderSummary(cart, MENU_ITEMS, draft.timeSlot),
    [cart, draft.timeSlot]
  );

  const qtyFor = (id: string) => cart.find((c) => c.dishId === id)?.quantity ?? 0;

  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Search plov, lagman, tea..."
          placeholderTextColor={colors.textMuted}
          style={styles.search}
        />

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chips}
        >
          {MENU_CATEGORIES.map((cat) => (
            <CategoryChip
              key={cat}
              label={cat}
              active={selectedCategory === cat}
              onPress={() => setSelectedCategory(cat)}
            />
          ))}
        </ScrollView>

        {filtered.length > 0 ? (
          filtered.map((dish) => (
            <DishCard
              key={dish.id}
              dish={dish}
              cartQty={qtyFor(dish.id)}
              onPress={() => router.push({ pathname: '/dish/[id]', params: { id: dish.id } })}
              onQuickAdd={() => addToCart(dish.id, 1)}
            />
          ))
        ) : (
          <EmptyState
            title="No dishes found"
            subtitle="Try clearing your search or picking another category."
            actionLabel="Reset Filters"
            onAction={() => {
              setQuery('');
              setSelectedCategory('All');
            }}
          />
        )}
      </ScrollView>

      {cartCount > 0 ? (
        <View style={styles.footerBar}>
          <PrimaryButton
            label={`Pre-Order (${cartCount}) • ${formatUZS(summary.totalUZS)}`}
            onPress={() => router.push('/preorder')}
          />
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.cream },
  content: { padding: 16, paddingBottom: 92 },
  search: {
    backgroundColor: colors.card,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: radii.md,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 14,
    color: colors.espresso,
    marginBottom: 12,
  },
  chips: { paddingBottom: 14 },
  footerBar: {
    position: 'absolute',
    left: 16,
    right: 16,
    bottom: 12,
  },
});
