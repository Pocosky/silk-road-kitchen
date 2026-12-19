import React, { useMemo, useState } from 'react';
import { Alert, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { BookingCard } from '@/components/BookingCard';
import { EmptyState } from '@/components/EmptyState';
import { PrimaryButton } from '@/components/PrimaryButton';
import { useBookings } from '@/context/BookingContext';
import { colors, radii } from '@/theme/colors';

export default function MyBookingsScreen() {
  const router = useRouter();
  const { bookings, cancelBooking, resetDemoData } = useBookings();
  const [tab, setTab] = useState<'upcoming' | 'history'>('upcoming');

  const upcoming = useMemo(
    () => bookings.filter((b) => b.status === 'Confirmed'),
    [bookings]
  );
  const history = useMemo(
    () => bookings.filter((b) => b.status !== 'Confirmed'),
    [bookings]
  );

  const list = tab === 'upcoming' ? upcoming : history;

  const confirmCancel = (bookingId: string, code: string) => {
    const message = `Release the table slot for ${code}?`;
    if (Platform.OS === 'web') {
      const ok = typeof globalThis.confirm === 'function' ? globalThis.confirm(message) : true;
      if (ok) cancelBooking(bookingId);
      return;
    }
    Alert.alert('Cancel Reservation', message, [
      { text: 'Keep', style: 'cancel' },
      { text: 'Cancel Booking', style: 'destructive', onPress: () => cancelBooking(bookingId) },
    ]);
  };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.segment}>
        <Pressable
          onPress={() => setTab('upcoming')}
          style={[styles.segBtn, tab === 'upcoming' && styles.segActive]}
        >
          <Text style={[styles.segText, tab === 'upcoming' && styles.segTextActive]}>
            Upcoming ({upcoming.length})
          </Text>
        </Pressable>
        <Pressable
          onPress={() => setTab('history')}
          style={[styles.segBtn, tab === 'history' && styles.segActive]}
        >
          <Text style={[styles.segText, tab === 'history' && styles.segTextActive]}>
            History ({history.length})
          </Text>
        </Pressable>
      </View>

      {list.length > 0 ? (
        list.map((bk) => (
          <BookingCard
            key={bk.id}
            booking={bk}
            onEditPreOrder={
              bk.status === 'Confirmed'
                ? () => router.push({ pathname: '/preorder', params: { editBookingId: bk.id } })
                : undefined
            }
            onCancel={
              bk.status === 'Confirmed'
                ? () => confirmCancel(bk.id, bk.confirmationCode)
                : undefined
            }
          />
        ))
      ) : (
        <EmptyState
          title={tab === 'upcoming' ? 'No upcoming bookings' : 'No past bookings'}
          subtitle={
            tab === 'upcoming'
              ? 'Reserve a table and pre-order your meal in less than a minute.'
              : 'Cancelled and completed visits will appear here.'
          }
          actionLabel={tab === 'upcoming' ? 'Book a Table' : undefined}
          onAction={tab === 'upcoming' ? () => router.push('/(tabs)/book') : undefined}
        />
      )}

      <View style={styles.staffBox}>
        <Text style={styles.staffHeading}>Staff & Operations (Demo Screens)</Text>
        <View style={styles.staffRow}>
          <PrimaryButton
            label="Manage Tables"
            onPress={() => router.push('/manage/tables')}
            variant="secondary"
            size="sm"
            style={styles.staffBtn}
          />
          <PrimaryButton
            label="Kitchen Queue"
            onPress={() => router.push('/manage/kitchen')}
            size="sm"
            style={styles.staffBtn}
          />
        </View>
        <PrimaryButton
          label="Reset Demo Seed Data"
          onPress={() => void resetDemoData()}
          variant="outline"
          size="sm"
          style={styles.resetBtn}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.cream },
  content: { padding: 16, paddingBottom: 32 },
  segment: {
    flexDirection: 'row',
    backgroundColor: colors.creamDark,
    borderRadius: radii.sm,
    padding: 4,
    marginBottom: 14,
  },
  segBtn: { flex: 1, paddingVertical: 9, borderRadius: 6, alignItems: 'center' },
  segActive: { backgroundColor: colors.terracotta },
  segText: { fontSize: 13, fontWeight: '700', color: colors.textMuted },
  segTextActive: { color: colors.cream },
  staffBox: {
    backgroundColor: colors.espresso,
    borderRadius: radii.lg,
    padding: 14,
    marginTop: 18,
  },
  staffHeading: { fontSize: 13, fontWeight: '700', color: '#F5B441', marginBottom: 10 },
  staffRow: { flexDirection: 'row', gap: 10 },
  staffBtn: { flex: 1, paddingVertical: 10 },
  resetBtn: { marginTop: 10, paddingVertical: 9 },
});
