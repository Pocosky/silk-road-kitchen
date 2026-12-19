import React from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { DishCard } from '@/components/DishCard';
import { useBookings } from '@/context/BookingContext';
import { MENU_ITEMS } from '@/data/menu';
import { RESTAURANT_INFO } from '@/data/restaurant';
import { colors, radii } from '@/theme/colors';

export default function HomeScreen() {
  const router = useRouter();
  const { bookings, cart, cartCount, addToCart } = useBookings();

  const upcomingCount = bookings.filter((b) => b.status === 'Confirmed').length;
  const signatures = MENU_ITEMS.filter((item) => item.isSignature);

  const qtyFor = (id: string) => cart.find((c) => c.dishId === id)?.quantity ?? 0;

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.heroWrap}>
        <Image
          source={require('../../../assets/images/hero-banner.png')}
          style={styles.heroImg}
          resizeMode="cover"
        />
        <Pressable onPress={() => router.push('/(tabs)/book')} style={styles.heroCta}>
          <Text style={styles.heroCtaText}>Book a Table</Text>
        </Pressable>
      </View>

      <Text style={styles.sectionTitle}>Quick Actions</Text>
      <View style={styles.grid}>
        <Pressable style={styles.tile} onPress={() => router.push('/(tabs)/menu')}>
          <Text style={styles.tileTitle}>Browse Menu</Text>
          <Text style={styles.tileSub}>{MENU_ITEMS.length} Uzbek dishes</Text>
        </Pressable>
        <Pressable style={styles.tile} onPress={() => router.push('/preorder')}>
          <Text style={styles.tileTitle}>Pre-Order Cart</Text>
          <Text style={styles.tileSub}>
            {cartCount > 0 ? `${cartCount} items ready` : 'Add dishes ahead'}
          </Text>
        </Pressable>
        <Pressable style={styles.tile} onPress={() => router.push('/(tabs)/bookings')}>
          <Text style={styles.tileTitle}>My Bookings</Text>
          <Text style={styles.tileSub}>{upcomingCount} upcoming</Text>
        </Pressable>
        <Pressable style={styles.tile} onPress={() => router.push('/manage/kitchen')}>
          <Text style={styles.tileTitle}>Staff Console</Text>
          <Text style={styles.tileSub}>Kitchen & Tables</Text>
        </Pressable>
      </View>

      <View style={styles.rowBetween}>
        <Text style={styles.sectionTitle}>Signature Dishes</Text>
        <Pressable onPress={() => router.push('/(tabs)/menu')}>
          <Text style={styles.link}>See all</Text>
        </Pressable>
      </View>

      {signatures.map((dish) => (
        <DishCard
          key={dish.id}
          dish={dish}
          cartQty={qtyFor(dish.id)}
          onPress={() => router.push({ pathname: '/dish/[id]', params: { id: dish.id } })}
          onQuickAdd={() => addToCart(dish.id, 1)}
        />
      ))}

      <View style={styles.infoBox}>
        <Text style={styles.infoTitle}>
          {RESTAURANT_INFO.city} • Open daily {RESTAURANT_INFO.openHour}–{RESTAURANT_INFO.closeHour}
        </Text>
        <Text style={styles.infoSub}>
          Tables from 2 to 8 seats. Pre-order slow-cooked dishes like Wedding Plov (60 min) so food is
          ready when you arrive.
        </Text>
        <Text style={styles.infoNote}>{RESTAURANT_INFO.phoneLabel}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.cream },
  content: { padding: 16, paddingBottom: 28 },
  heroWrap: {
    borderRadius: radii.lg,
    overflow: 'hidden',
    backgroundColor: colors.espresso,
    marginBottom: 20,
  },
  heroImg: { width: '100%', height: 185 },
  heroCta: {
    backgroundColor: colors.terracotta,
    minHeight: 56,
    paddingVertical: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  heroCtaText: { color: colors.cream, fontSize: 18, fontWeight: '700' },
  sectionTitle: { fontSize: 17, fontWeight: '800', color: colors.espresso, marginBottom: 10 },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  link: { fontSize: 13, fontWeight: '700', color: colors.terracotta, marginBottom: 10 },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  tile: {
    width: '48.5%',
    backgroundColor: colors.card,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: radii.md,
    padding: 14,
    marginBottom: 10,
  },
  tileTitle: { fontSize: 14, fontWeight: '700', color: colors.espresso },
  tileSub: { fontSize: 12, color: colors.terracotta, marginTop: 4, fontWeight: '600' },
  infoBox: {
    marginTop: 12,
    backgroundColor: colors.creamDark,
    borderRadius: radii.md,
    padding: 14,
  },
  infoTitle: { fontSize: 13, fontWeight: '700', color: colors.espresso },
  infoSub: { fontSize: 12, color: colors.textMuted, marginTop: 4, lineHeight: 18 },
  infoNote: { fontSize: 11, color: colors.terracotta, marginTop: 6, fontStyle: 'italic' },
});
