import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { EmptyState } from '@/components/EmptyState';
import { PrimaryButton } from '@/components/PrimaryButton';
import { useBookings } from '@/context/BookingContext';
import { formatDateLabel, formatUZS } from '@/services/bookingEngine';
import { colors, radii } from '@/theme/colors';

export default function BookingConfirmedScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const router = useRouter();
  const { bookings } = useBookings();

  const booking = bookings.find((b) => b.id === String(id)) ?? bookings[0];

  if (!booking) {
    return (
      <View style={styles.fallback}>
        <EmptyState
          title="No booking found"
          subtitle="Return home to start a new reservation."
          actionLabel="Go Home"
          onAction={() => router.replace('/(tabs)')}
        />
      </View>
    );
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.checkCircle}>
        <Text style={styles.checkMark}>✓</Text>
      </View>
      <Text style={styles.title}>Booking Confirmed!</Text>
      <Text style={styles.code}>Code: {booking.confirmationCode}</Text>

      <View style={styles.card}>
        <ReceiptRow label="Guest" value={`${booking.guest.name} (${booking.guest.phone})`} />
        <ReceiptRow
          label="Table"
          value={`Table ${booking.tableNumber} (${booking.tableCapacity} seats)`}
        />
        <ReceiptRow
          label="Date / Time"
          value={`${formatDateLabel(booking.date)}, ${booking.timeSlot}`}
        />
        <ReceiptRow label="Party Size" value={`${booking.partySize} guests`} />
        <ReceiptRow
          label="Kitchen Start"
          value={
            booking.kitchenStartAt
              ? `${booking.kitchenStartAt} (${booking.prepTimeMins} min prep)`
              : 'Not needed yet'
          }
        />
        <ReceiptRow
          label="Pre-Order"
          value={
            booking.preOrder.length > 0
              ? booking.preOrder.map((p) => `${p.quantity}x ${p.dishName}`).join(', ')
              : 'None (table only)'
          }
        />
        <ReceiptRow label="Est. Total" value={formatUZS(booking.totalUZS)} last />
      </View>

      <PrimaryButton
        label="View My Bookings"
        onPress={() => router.replace('/(tabs)/bookings')}
        style={styles.cta}
      />
      <PrimaryButton
        label="Back to Home"
        onPress={() => router.replace('/(tabs)')}
        variant="outline"
        style={styles.secondary}
      />
    </ScrollView>
  );
}

function ReceiptRow({ label, value, last }: { label: string; value: string; last?: boolean }) {
  return (
    <View style={[styles.row, !last && styles.rowBorder]}>
      <Text style={styles.rowLabel}>{label}</Text>
      <Text style={styles.rowValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.cream },
  fallback: { flex: 1, padding: 16, backgroundColor: colors.cream },
  content: { padding: 20, alignItems: 'center', paddingBottom: 32 },
  checkCircle: {
    width: 78,
    height: 78,
    borderRadius: 39,
    backgroundColor: colors.successBg,
    borderWidth: 3,
    borderColor: colors.success,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
  },
  checkMark: { fontSize: 38, color: colors.success, fontWeight: '800' },
  title: { fontSize: 22, fontWeight: '800', color: colors.espresso, marginTop: 14 },
  code: { fontSize: 16, fontWeight: '800', color: colors.terracotta, marginTop: 4, marginBottom: 18 },
  card: {
    width: '100%',
    backgroundColor: colors.card,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: radii.lg,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  row: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 11, gap: 12 },
  rowBorder: { borderBottomWidth: 1, borderBottomColor: colors.creamDark },
  rowLabel: { fontSize: 13, color: colors.textMuted, minWidth: 92 },
  rowValue: { fontSize: 13, color: colors.espresso, fontWeight: '700', flex: 1, textAlign: 'right' },
  cta: { width: '100%', marginTop: 22 },
  secondary: { width: '100%', marginTop: 10 },
});
