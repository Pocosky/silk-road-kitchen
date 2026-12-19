import React, { useMemo } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { EmptyState } from '@/components/EmptyState';
import { PrimaryButton } from '@/components/PrimaryButton';
import { StatusBadge } from '@/components/StatusBadge';
import { useBookings } from '@/context/BookingContext';
import { formatDateLabel, formatUZS } from '@/services/bookingEngine';
import { colors, radii } from '@/theme/colors';
import type { KitchenStatus } from '@/types/models';

const NEXT_STATUS: Record<KitchenStatus, KitchenStatus | null> = {
  None: 'Queued',
  Queued: 'Preparing',
  Preparing: 'Ready',
  Ready: 'Served',
  Served: null,
};

export default function KitchenQueueScreen() {
  const { bookings, updateKitchenStatus } = useBookings();

  const tickets = useMemo(
    () =>
      bookings
        .filter((b) => b.status === 'Confirmed' && b.preOrder.length > 0)
        .sort((a, b) =>
          `${a.date} ${a.kitchenStartAt}`.localeCompare(`${b.date} ${b.kitchenStartAt}`)
        ),
    [bookings]
  );

  const toneFor = (st: KitchenStatus) => {
    if (st === 'Ready' || st === 'Served') return 'success' as const;
    if (st === 'Preparing') return 'warn' as const;
    return 'info' as const;
  };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.heading}>Active Pre-Order Queue ({tickets.length})</Text>
      <Text style={styles.sub}>
        Tickets are ordered by recommended kitchen start time so hot dishes match table arrival.
      </Text>

      {tickets.length === 0 ? (
        <EmptyState
          title="Kitchen queue is clear"
          subtitle="Confirmed reservations with pre-ordered dishes will appear here automatically."
        />
      ) : (
        tickets.map((ticket) => {
          const next = NEXT_STATUS[ticket.kitchenStatus];
          return (
            <View key={ticket.id} style={styles.card}>
              <View style={styles.row}>
                <Text style={styles.code}>
                  {ticket.confirmationCode} • Table {ticket.tableNumber}
                </Text>
                <StatusBadge label={ticket.kitchenStatus} tone={toneFor(ticket.kitchenStatus)} />
              </View>
              <Text style={styles.timing}>
                Start: {ticket.kitchenStartAt} → Arrive: {formatDateLabel(ticket.date)}{' '}
                {ticket.timeSlot} ({ticket.prepTimeMins} min)
              </Text>
              <View style={styles.items}>
                {ticket.preOrder.map((p) => (
                  <Text key={p.dishId} style={styles.itemLine}>
                    • {p.quantity}× {p.dishName} ({p.prepTimeMins} min)
                  </Text>
                ))}
              </View>
              <Text style={styles.total}>{formatUZS(ticket.totalUZS)}</Text>
              {next ? (
                <PrimaryButton
                  label={`Mark as ${next}`}
                  onPress={() => updateKitchenStatus(ticket.id, next)}
                  variant={next === 'Preparing' ? 'secondary' : 'primary'}
                  size="sm"
                  style={styles.btn}
                />
              ) : (
                <Text style={styles.done}>Order completed and served.</Text>
              )}
            </View>
          );
        })
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.cream },
  content: { padding: 16, paddingBottom: 32 },
  heading: { fontSize: 18, fontWeight: '800', color: colors.espresso },
  sub: { fontSize: 12, color: colors.textMuted, marginTop: 4, marginBottom: 14 },
  card: {
    backgroundColor: colors.card,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: radii.lg,
    padding: 14,
    marginBottom: 12,
  },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  code: { fontSize: 15, fontWeight: '800', color: colors.espresso },
  timing: { fontSize: 12, fontWeight: '700', color: colors.terracotta, marginTop: 6 },
  items: { backgroundColor: colors.creamDark, borderRadius: radii.sm, padding: 10, marginTop: 10 },
  itemLine: { fontSize: 13, color: colors.espresso, marginBottom: 2 },
  total: { fontSize: 13, fontWeight: '700', color: colors.espresso, marginTop: 8 },
  btn: { marginTop: 12, paddingVertical: 10 },
  done: { fontSize: 12, color: colors.success, fontWeight: '700', marginTop: 10 },
});
