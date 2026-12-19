import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { formatDateLabel, formatUZS } from '@/services/bookingEngine';
import { colors, radii } from '@/theme/colors';
import type { Booking } from '@/types/models';
import { PrimaryButton } from './PrimaryButton';
import { StatusBadge } from './StatusBadge';

interface Props {
  booking: Booking;
  onEditPreOrder?: () => void;
  onCancel?: () => void;
}

export function BookingCard({ booking, onEditPreOrder, onCancel }: Props) {
  const tone =
    booking.status === 'Confirmed'
      ? 'success'
      : booking.status === 'Cancelled'
      ? 'warn'
      : 'neutral';

  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <Text style={styles.code}>{booking.confirmationCode}</Text>
        <StatusBadge label={booking.status} tone={tone} />
      </View>

      <Text style={styles.line}>
        {formatDateLabel(booking.date)} • {booking.timeSlot} • Table {booking.tableNumber} (
        {booking.tableCapacity} seats)
      </Text>
      <Text style={styles.sub}>
        {booking.partySize} guests • {booking.guest.name}
      </Text>

      {booking.preOrder.length > 0 ? (
        <View style={styles.orderBox}>
          <Text style={styles.orderText}>
            Pre-order: {booking.preOrder.map((p) => `${p.quantity}x ${p.dishName}`).join(', ')}
          </Text>
          <Text style={styles.orderMeta}>
            {formatUZS(booking.totalUZS)} • Prep {booking.prepTimeMins} min • Kitchen start{' '}
            {booking.kitchenStartAt} ({booking.kitchenStatus})
          </Text>
        </View>
      ) : (
        <Text style={styles.noOrder}>No pre-order attached yet (table only)</Text>
      )}

      {booking.status === 'Confirmed' && (onEditPreOrder || onCancel) ? (
        <View style={styles.actions}>
          {onEditPreOrder ? (
            <PrimaryButton
              label={booking.preOrder.length > 0 ? 'Edit Pre-Order' : 'Add Pre-Order'}
              onPress={onEditPreOrder}
              variant="secondary"
              size="sm"
              style={styles.actionBtn}
            />
          ) : null}
          {onCancel ? (
            <PrimaryButton
              label="Cancel"
              onPress={onCancel}
              variant="outline"
              size="sm"
              style={styles.cancelBtn}
            />
          ) : null}
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: radii.lg,
    padding: 14,
    marginBottom: 12,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  code: { fontSize: 16, fontWeight: '800', color: colors.espresso },
  line: { fontSize: 13, fontWeight: '600', color: colors.espresso },
  sub: { fontSize: 12, color: colors.textMuted, marginTop: 2 },
  orderBox: {
    backgroundColor: colors.creamDark,
    borderRadius: radii.sm,
    padding: 10,
    marginTop: 10,
  },
  orderText: { fontSize: 12, color: colors.espresso, fontWeight: '600' },
  orderMeta: { fontSize: 11, color: colors.terracotta, marginTop: 3, fontWeight: '600' },
  noOrder: { fontSize: 12, color: colors.textMuted, marginTop: 8, fontStyle: 'italic' },
  actions: { flexDirection: 'row', marginTop: 12, gap: 8 },
  actionBtn: { flex: 1, paddingVertical: 10 },
  cancelBtn: { paddingVertical: 10, paddingHorizontal: 18 },
});
