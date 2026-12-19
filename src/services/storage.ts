import AsyncStorage from '@react-native-async-storage/async-storage';
import type { Booking, DiningTable } from '@/types/models';

const BOOKINGS_KEY = '@srk_bookings_v1';
const TABLES_KEY = '@srk_tables_v1';

export async function loadBookings(): Promise<Booking[] | null> {
  try {
    const raw = await AsyncStorage.getItem(BOOKINGS_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) ? (parsed as Booking[]) : null;
  } catch {
    return null;
  }
}

export async function saveBookings(bookings: Booking[]): Promise<void> {
  try {
    await AsyncStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings));
  } catch {
    // Non-fatal in prototype mode
  }
}

export async function loadTables(): Promise<DiningTable[] | null> {
  try {
    const raw = await AsyncStorage.getItem(TABLES_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) ? (parsed as DiningTable[]) : null;
  } catch {
    return null;
  }
}

export async function saveTables(tables: DiningTable[]): Promise<void> {
  try {
    await AsyncStorage.setItem(TABLES_KEY, JSON.stringify(tables));
  } catch {
    // Non-fatal in prototype mode
  }
}

export async function clearAllStorage(): Promise<void> {
  try {
    await AsyncStorage.multiRemove([BOOKINGS_KEY, TABLES_KEY]);
  } catch {
    // Non-fatal
  }
}
