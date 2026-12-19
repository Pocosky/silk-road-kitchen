import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useRouter } from 'expo-router';
import { PrimaryButton } from '@/components/PrimaryButton';
import { useBookings } from '@/context/BookingContext';
import { RESTAURANT_INFO } from '@/data/restaurant';
import {
  formatDateLabel,
  getAvailableTables,
  getRelativeDateISO,
  getSuggestedSlots,
  isValidGuestContact,
} from '@/services/bookingEngine';
import { colors, radii } from '@/theme/colors';

const PARTY_SIZES = [1, 2, 3, 4, 5, 6, 7, 8];

export default function BookTableScreen() {
  const router = useRouter();
  const { tables, bookings, draft, cartCount, setDraftField, createBooking } = useBookings();
  const [errorMsg, setErrorMsg] = useState('');

  const dateOptions = useMemo(
    () => [0, 1, 2, 3, 4, 5, 6].map((offset) => getRelativeDateISO(offset)),
    []
  );

  const availableTables = useMemo(
    () => getAvailableTables(tables, bookings, draft.partySize, draft.date, draft.timeSlot),
    [tables, bookings, draft.partySize, draft.date, draft.timeSlot]
  );

  const suggestedSlots = useMemo(
    () =>
      availableTables.length === 0
        ? getSuggestedSlots(
            tables,
            bookings,
            draft.partySize,
            draft.date,
            draft.timeSlot,
            RESTAURANT_INFO.timeSlots
          )
        : [],
    [availableTables.length, tables, bookings, draft.partySize, draft.date, draft.timeSlot]
  );

  const activeTableId = useMemo(() => {
    if (draft.tableId && availableTables.some((t) => t.id === draft.tableId)) {
      return draft.tableId;
    }
    return availableTables[0]?.id ?? null;
  }, [availableTables, draft.tableId]);

  const validateAndSyncTable = (): boolean => {
    if (!activeTableId) {
      setErrorMsg('No free table for that slot. Pick one of the suggested times below.');
      return false;
    }
    if (!isValidGuestContact(draft.guestName, draft.guestPhone)) {
      setErrorMsg('Enter your name (2+ chars) and phone number (7+ digits).');
      return false;
    }
    setDraftField('tableId', activeTableId);
    setErrorMsg('');
    return true;
  };

  const handleGoPreOrder = () => {
    if (!validateAndSyncTable()) return;
    router.push('/preorder');
  };

  const handleConfirmTableOnly = () => {
    if (!validateAndSyncTable() || !activeTableId) return;
    const res = createBooking(false, activeTableId);
    if (res.error) {
      setErrorMsg(res.error);
      return;
    }
    if (res.booking) {
      router.replace({ pathname: '/booking-confirmed', params: { id: res.booking.id } });
    }
  };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.label}>1. Party Size (1–8 guests)</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.rowGap}>
        {PARTY_SIZES.map((size) => {
          const active = draft.partySize === size;
          return (
            <Pressable
              key={size}
              onPress={() => {
                setDraftField('partySize', size);
                setDraftField('tableId', null);
              }}
              style={[styles.numChip, active && styles.chipActive]}
            >
              <Text style={[styles.chipText, active && styles.chipTextActive]}>{size}</Text>
            </Pressable>
          );
        })}
      </ScrollView>

      <Text style={styles.label}>2. Date</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.rowGap}>
        {dateOptions.map((dt) => {
          const active = draft.date === dt;
          return (
            <Pressable
              key={dt}
              onPress={() => {
                setDraftField('date', dt);
                setDraftField('tableId', null);
              }}
              style={[styles.dateChip, active && styles.chipActive]}
            >
              <Text style={[styles.chipText, active && styles.chipTextActive]}>
                {formatDateLabel(dt)}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>

      <Text style={styles.label}>3. Time Slot ({RESTAURANT_INFO.openHour}–22:00)</Text>
      <View style={styles.slotGrid}>
        {RESTAURANT_INFO.timeSlots.map((slot) => {
          const active = draft.timeSlot === slot;
          return (
            <Pressable
              key={slot}
              onPress={() => {
                setDraftField('timeSlot', slot);
                setDraftField('tableId', null);
              }}
              style={[styles.slotBtn, active && styles.slotActive]}
            >
              <Text style={[styles.chipText, active && styles.chipTextActive]}>{slot}</Text>
            </Pressable>
          );
        })}
      </View>

      <Text style={styles.label}>4. Available Tables (Best-Fit)</Text>
      {availableTables.length > 0 ? (
        availableTables.slice(0, 4).map((t) => {
          const selected = activeTableId === t.id;
          return (
            <Pressable
              key={t.id}
              onPress={() => setDraftField('tableId', t.id)}
              style={[styles.tableRow, selected && styles.tableSelected]}
            >
              <Text style={styles.tableTitle}>
                Table {t.number} • {t.capacity} seats
              </Text>
              <Text style={styles.tableSub}>{t.zone} Zone</Text>
            </Pressable>
          );
        })
      ) : (
        <View style={styles.warnBox}>
          <Text style={styles.warnTitle}>No tables available at {draft.timeSlot}</Text>
          {suggestedSlots.length > 0 ? (
            <View style={styles.altRow}>
              {suggestedSlots.map((slot) => (
                <Pressable
                  key={slot}
                  onPress={() => setDraftField('timeSlot', slot)}
                  style={styles.altBtn}
                >
                  <Text style={styles.altText}>Try {slot}</Text>
                </Pressable>
              ))}
            </View>
          ) : (
            <Text style={styles.warnSub}>Please pick another date or smaller party size.</Text>
          )}
        </View>
      )}

      <Text style={styles.label}>5. Guest Contact</Text>
      <TextInput
        value={draft.guestName}
        onChangeText={(v) => setDraftField('guestName', v)}
        placeholder="Guest name (e.g. Timur)"
        placeholderTextColor={colors.textMuted}
        style={styles.input}
      />
      <TextInput
        value={draft.guestPhone}
        onChangeText={(v) => setDraftField('guestPhone', v)}
        placeholder="Phone (+998 90 123 45 67)"
        placeholderTextColor={colors.textMuted}
        keyboardType="phone-pad"
        style={styles.input}
      />
      <TextInput
        value={draft.notes}
        onChangeText={(v) => setDraftField('notes', v)}
        placeholder="Notes (optional: baby chair, window seat)"
        placeholderTextColor={colors.textMuted}
        style={styles.input}
      />

      {errorMsg ? <Text style={styles.error}>{errorMsg}</Text> : null}

      <PrimaryButton
        label={cartCount > 0 ? `Review Pre-Order (${cartCount}) →` : 'Continue to Pre-Order →'}
        onPress={handleGoPreOrder}
        style={styles.cta}
      />
      <PrimaryButton
        label="Confirm Table Only"
        onPress={handleConfirmTableOnly}
        variant="outline"
        style={styles.secondaryCta}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.cream },
  content: { padding: 16, paddingBottom: 32 },
  label: { fontSize: 14, fontWeight: '800', color: colors.espresso, marginTop: 12, marginBottom: 8 },
  rowGap: { gap: 8, paddingBottom: 4 },
  numChip: {
    width: 44,
    height: 44,
    borderRadius: radii.sm,
    backgroundColor: colors.card,
    borderWidth: 1.5,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dateChip: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: radii.sm,
    backgroundColor: colors.card,
    borderWidth: 1.5,
    borderColor: colors.border,
  },
  slotGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  slotBtn: {
    width: '31%',
    paddingVertical: 9,
    borderRadius: radii.sm,
    backgroundColor: colors.card,
    borderWidth: 1.5,
    borderColor: colors.border,
    alignItems: 'center',
  },
  chipActive: { backgroundColor: colors.terracotta, borderColor: colors.terracotta },
  slotActive: { backgroundColor: colors.saffron, borderColor: colors.saffron },
  chipText: { fontSize: 13, fontWeight: '700', color: colors.espresso },
  chipTextActive: { color: colors.cream },
  tableRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: radii.md,
    padding: 13,
    marginBottom: 8,
  },
  tableSelected: { backgroundColor: colors.successBg, borderColor: colors.success },
  tableTitle: { fontSize: 14, fontWeight: '700', color: colors.espresso },
  tableSub: { fontSize: 12, color: colors.textMuted, fontWeight: '600' },
  warnBox: {
    backgroundColor: colors.warnBg,
    borderColor: colors.saffron,
    borderWidth: 1.5,
    borderRadius: radii.md,
    padding: 12,
  },
  warnTitle: { fontSize: 13, fontWeight: '700', color: colors.espresso },
  warnSub: { fontSize: 12, color: colors.textMuted, marginTop: 4 },
  altRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 8 },
  altBtn: {
    backgroundColor: colors.terracotta,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: radii.sm,
  },
  altText: { color: colors.cream, fontSize: 12, fontWeight: '700' },
  input: {
    backgroundColor: colors.card,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: radii.sm,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: colors.espresso,
    marginBottom: 8,
  },
  error: { color: colors.danger, fontSize: 12, fontWeight: '600', marginTop: 4 },
  cta: { marginTop: 14 },
  secondaryCta: { marginTop: 8 },
});
