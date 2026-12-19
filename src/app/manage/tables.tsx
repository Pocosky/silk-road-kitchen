import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { StatusBadge } from '@/components/StatusBadge';
import { useBookings } from '@/context/BookingContext';
import { getRelativeDateISO } from '@/services/bookingEngine';
import { colors, radii } from '@/theme/colors';
import type { TableStatus } from '@/types/models';

const STATUS_OPTIONS: TableStatus[] = ['Available', 'Reserved', 'Maintenance'];

export default function ManageTablesScreen() {
  const { tables, bookings, setTableStatus } = useBookings();
  const today = getRelativeDateISO(0);

  const countBy = (st: TableStatus) => tables.filter((t) => t.status === st).length;

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.summaryRow}>
        <View style={styles.statCard}>
          <Text style={styles.statNum}>{countBy('Available')}</Text>
          <Text style={styles.statLbl}>Available</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNum}>{countBy('Reserved')}</Text>
          <Text style={styles.statLbl}>Reserved</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNum}>{countBy('Maintenance')}</Text>
          <Text style={styles.statLbl}>Maintenance</Text>
        </View>
      </View>

      {tables.map((table) => {
        const todayBookings = bookings.filter(
          (b) => b.tableId === table.id && b.date === today && b.status === 'Confirmed'
        );
        const tone =
          table.status === 'Available'
            ? 'success'
            : table.status === 'Reserved'
            ? 'warn'
            : 'danger';

        return (
          <View key={table.id} style={styles.card}>
            <View style={styles.topRow}>
              <View>
                <Text style={styles.title}>
                  Table {table.number} • {table.capacity} seats
                </Text>
                <Text style={styles.sub}>
                  {table.zone} Zone • {todayBookings.length} booking(s) today
                </Text>
              </View>
              <StatusBadge label={table.status} tone={tone} />
            </View>

            {todayBookings.length > 0 ? (
              <Text style={styles.slots}>
                Slots today: {todayBookings.map((b) => `${b.timeSlot} (${b.confirmationCode})`).join(', ')}
              </Text>
            ) : null}

            <View style={styles.actions}>
              {STATUS_OPTIONS.map((st) => {
                const active = table.status === st;
                return (
                  <Pressable
                    key={st}
                    onPress={() => setTableStatus(table.id, st)}
                    style={[styles.btn, active && styles.btnActive]}
                  >
                    <Text style={[styles.btnText, active && styles.btnTextActive]}>{st}</Text>
                  </Pressable>
                );
              })}
            </View>
          </View>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.cream },
  content: { padding: 16, paddingBottom: 32 },
  summaryRow: { flexDirection: 'row', gap: 10, marginBottom: 16 },
  statCard: {
    flex: 1,
    backgroundColor: colors.espresso,
    borderRadius: radii.md,
    padding: 12,
    alignItems: 'center',
  },
  statNum: { fontSize: 22, fontWeight: '800', color: '#F5B441' },
  statLbl: { fontSize: 11, color: colors.cream, marginTop: 2 },
  card: {
    backgroundColor: colors.card,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: radii.md,
    padding: 14,
    marginBottom: 10,
  },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { fontSize: 15, fontWeight: '800', color: colors.espresso },
  sub: { fontSize: 12, color: colors.textMuted, marginTop: 2 },
  slots: { fontSize: 12, color: colors.info, fontWeight: '600', marginTop: 8 },
  actions: { flexDirection: 'row', gap: 6, marginTop: 12 },
  btn: {
    flex: 1,
    paddingVertical: 7,
    borderRadius: radii.sm,
    backgroundColor: colors.creamDark,
    alignItems: 'center',
  },
  btnActive: { backgroundColor: colors.terracotta },
  btnText: { fontSize: 11, fontWeight: '700', color: colors.espresso },
  btnTextActive: { color: colors.cream },
});
