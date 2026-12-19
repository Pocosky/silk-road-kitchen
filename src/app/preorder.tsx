import React, { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { EmptyState } from '@/components/EmptyState';
import { PrimaryButton } from '@/components/PrimaryButton';
import { QuantityStepper } from '@/components/QuantityStepper';
import { useBookings } from '@/context/BookingContext';
import { MENU_ITEMS } from '@/data/menu';
import {
  calcPreOrderSummary,
  formatDateLabel,
  formatUZS,
  getMinutesUntilSlot,
  hasTwoHourNotice,
  isValidGuestContact,
} from '@/services/bookingEngine';
import { colors, radii } from '@/theme/colors';
import type { CartEntry } from '@/types/models';

export default function PreOrderScreen() {
  const { editBookingId } = useLocalSearchParams<{ editBookingId?: string }>();
  const router = useRouter();
  const {
    bookings,
    tables,
    draft,
    cart,
    setCartQuantity,
    createBooking,
    updateBookingPreOrder,
  } = useBookings();

  const editingBooking = editBookingId
    ? bookings.find((b) => b.id === String(editBookingId))
    : undefined;

  const [editCart, setEditCart] = useState<CartEntry[]>(() =>
    editingBooking
      ? editingBooking.preOrder.map((p) => ({ dishId: p.dishId, quantity: p.quantity }))
      : []
  );
  const [errorMsg, setErrorMsg] = useState('');

  const activeCart = editingBooking ? editCart : cart;
  const arrivalDate = editingBooking ? editingBooking.date : draft.date;
  const arrivalSlot = editingBooking ? editingBooking.timeSlot : draft.timeSlot;
  const minsUntilArrival = getMinutesUntilSlot(arrivalDate, arrivalSlot);
  const meetsTwoHourNotice = hasTwoHourNotice(arrivalDate, arrivalSlot);
  const selectedTable = tables.find((t) =>
    editingBooking ? t.id === editingBooking.tableId : t.id === draft.tableId
  );

  const summary = useMemo(
    () => calcPreOrderSummary(activeCart, MENU_ITEMS, arrivalSlot),
    [activeCart, arrivalSlot]
  );

  const setQty = (dishId: string, qty: number) => {
    if (!editingBooking) {
      setCartQuantity(dishId, qty);
      return;
    }
    setEditCart((prev) => {
      const clamped = Math.max(0, Math.min(20, qty));
      if (clamped === 0) return prev.filter((c) => c.dishId !== dishId);
      const exists = prev.find((c) => c.dishId === dishId);
      if (!exists) return [...prev, { dishId, quantity: clamped }];
      return prev.map((c) => (c.dishId === dishId ? { ...c, quantity: clamped } : c));
    });
  };

  const handleConfirm = () => {
    if (editingBooking) {
      updateBookingPreOrder(editingBooking.id, editCart);
      router.replace({ pathname: '/booking-confirmed', params: { id: editingBooking.id } });
      return;
    }
    if (!selectedTable || !isValidGuestContact(draft.guestName, draft.guestPhone)) {
      setErrorMsg('Select a table and guest details on the Book tab first.');
      return;
    }
    const res = createBooking(summary.itemCount > 0, selectedTable.id);
    if (res.error) {
      setErrorMsg(res.error);
      return;
    }
    if (res.booking) {
      router.replace({ pathname: '/booking-confirmed', params: { id: res.booking.id } });
    }
  };

  const quickQty = (id: string) => activeCart.find((c) => c.dishId === id)?.quantity ?? 0;

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.slotBanner}>
        <Text style={styles.slotTitle}>
          {editingBooking
            ? `Editing ${editingBooking.confirmationCode} • Table ${editingBooking.tableNumber}`
            : selectedTable
            ? `Table ${selectedTable.number} (${selectedTable.capacity} seats)`
            : 'No table selected yet'}
        </Text>
        <Text style={styles.slotSub}>
          {editingBooking
            ? `${formatDateLabel(editingBooking.date)} at ${editingBooking.timeSlot}`
            : `${formatDateLabel(draft.date)} at ${draft.timeSlot} • ${draft.partySize} guests`}
        </Text>
      </View>

      {summary.items.length === 0 ? (
        <EmptyState
          title="Your pre-order is empty"
          subtitle="Pick dishes below so our kitchen can start preparing before you arrive."
        />
      ) : (
        summary.items.map((item) => (
          <View key={item.dishId} style={styles.itemRow}>
            <View style={styles.itemInfo}>
              <Text style={styles.itemName}>{item.dishName}</Text>
              <Text style={styles.itemMeta}>
                {item.quantity} × {formatUZS(item.unitPriceUZS)} • {item.prepTimeMins} min
              </Text>
              <Text style={styles.itemTotal}>
                {formatUZS(item.unitPriceUZS * item.quantity)}
              </Text>
            </View>
            <QuantityStepper value={item.quantity} onChange={(q) => setQty(item.dishId, q)} />
          </View>
        ))
      )}

      {editingBooking ? (
        <View style={styles.quickAddBox}>
          <Text style={styles.quickHeading}>Add More Dishes</Text>
          {MENU_ITEMS.filter((m) => quickQty(m.id) === 0).map((dish) => (
            <View key={dish.id} style={styles.quickRow}>
              <Text style={styles.quickName}>
                {dish.name} ({dish.prepTimeMins}m)
              </Text>
              <PrimaryButton
                label={`+ ${formatUZS(dish.priceUZS)}`}
                onPress={() => setQty(dish.id, 1)}
                variant="outline"
                size="sm"
                style={styles.quickBtn}
              />
            </View>
          ))}
        </View>
      ) : (
        <PrimaryButton
          label="Browse Menu to Add Dishes"
          onPress={() => router.push('/(tabs)/menu')}
          variant="outline"
          style={styles.menuBtn}
        />
      )}

      <View style={styles.syncBox}>
        <Text style={styles.syncTitle}>Kitchen Sync Estimate</Text>
        <Text style={styles.syncLine}>Longest dish: {summary.longestDishMins} min</Text>
        <Text style={styles.syncLine}>
          Batch cook buffer: {summary.batchBufferMins} min (parallel stations)
        </Text>
        <Text style={styles.syncHighlight}>
          {summary.kitchenStartAt
            ? `Recommended start: ${summary.kitchenStartAt} (ready by ${arrivalSlot})`
            : 'Add dishes to calculate kitchen start time.'}
        </Text>
        {summary.itemCount > 0 ? (
          meetsTwoHourNotice ? (
            <Text style={styles.noticeOk}>
              Meets Chef Malika's 2-hour advance notice rule for fresh preparation.
            </Text>
          ) : (
            <Text style={styles.noticeWarn}>
              Chef Malika's policy: pre-orders work best 2+ hours before arrival
              {minsUntilArrival > 0 ? ` (${minsUntilArrival} min away)` : ' (slot is soon/past)'}.
              Allowed in this MVP demo, or pick a later slot.
            </Text>
          )
        ) : null}
      </View>

      <View style={styles.totalCard}>
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Dishes Total</Text>
          <Text style={styles.totalValue}>{formatUZS(summary.totalUZS)}</Text>
        </View>
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Table Reservation</Text>
          <Text style={styles.freeText}>0 UZS (Free)</Text>
        </View>
      </View>

      {errorMsg ? <Text style={styles.error}>{errorMsg}</Text> : null}

      <PrimaryButton
        label={
          editingBooking
            ? 'Save Updated Pre-Order'
            : summary.itemCount > 0
            ? 'Confirm Booking & Pre-Order'
            : 'Confirm Table Only'
        }
        onPress={handleConfirm}
        style={styles.confirmBtn}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.cream },
  content: { padding: 16, paddingBottom: 36 },
  slotBanner: {
    backgroundColor: colors.warnBg,
    borderWidth: 1.5,
    borderColor: colors.saffron,
    borderRadius: radii.md,
    padding: 12,
    marginBottom: 14,
  },
  slotTitle: { fontSize: 14, fontWeight: '800', color: colors.espresso },
  slotSub: { fontSize: 12, color: colors.textMuted, marginTop: 2 },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.card,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: radii.md,
    padding: 12,
    marginBottom: 10,
  },
  itemInfo: { flex: 1, marginRight: 8 },
  itemName: { fontSize: 14, fontWeight: '700', color: colors.espresso },
  itemMeta: { fontSize: 12, color: colors.textMuted, marginTop: 2 },
  itemTotal: { fontSize: 13, fontWeight: '700', color: colors.terracotta, marginTop: 4 },
  menuBtn: { marginTop: 10 },
  quickAddBox: { marginTop: 12 },
  quickHeading: { fontSize: 14, fontWeight: '700', color: colors.espresso, marginBottom: 8 },
  quickRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  quickName: { fontSize: 13, color: colors.espresso, flex: 1 },
  quickBtn: { paddingVertical: 6, paddingHorizontal: 10 },
  syncBox: {
    backgroundColor: colors.espresso,
    borderRadius: radii.md,
    padding: 14,
    marginTop: 16,
  },
  syncTitle: { fontSize: 14, fontWeight: '800', color: '#F5B441', marginBottom: 6 },
  syncLine: { fontSize: 12, color: colors.cream, marginBottom: 2 },
  syncHighlight: { fontSize: 12, color: '#F5B441', fontWeight: '700', marginTop: 6 },
  noticeOk: { fontSize: 11, color: '#86EFAC', fontWeight: '600', marginTop: 6 },
  noticeWarn: { fontSize: 11, color: '#FCA5A5', fontWeight: '600', marginTop: 6 },
  totalCard: {
    backgroundColor: colors.card,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: radii.md,
    padding: 14,
    marginTop: 12,
  },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 },
  totalLabel: { fontSize: 14, color: colors.espresso, fontWeight: '600' },
  totalValue: { fontSize: 15, color: colors.espresso, fontWeight: '800' },
  freeText: { fontSize: 13, color: colors.success, fontWeight: '700' },
  error: { color: colors.danger, fontSize: 12, fontWeight: '600', marginTop: 8 },
  confirmBtn: { marginTop: 16 },
});
