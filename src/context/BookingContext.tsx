import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { MENU_ITEMS } from '@/data/menu';
import { INITIAL_TABLES } from '@/data/restaurant';
import { buildSeedBookings } from '@/data/seedBookings';
import {
  calcPreOrderSummary,
  generateConfirmationCode,
  getRelativeDateISO,
  isTableAvailable,
} from '@/services/bookingEngine';
import {
  clearAllStorage,
  loadBookings,
  loadTables,
  saveBookings,
  saveTables,
} from '@/services/storage';
import type {
  Booking,
  CartEntry,
  DiningTable,
  DraftBooking,
  KitchenStatus,
  TableStatus,
} from '@/types/models';

interface CreateBookingResult {
  booking?: Booking;
  error?: string;
}

interface BookingContextValue {
  hydrated: boolean;
  bookings: Booking[];
  tables: DiningTable[];
  draft: DraftBooking;
  cart: CartEntry[];
  cartCount: number;
  setDraftField: <K extends keyof DraftBooking>(key: K, value: DraftBooking[K]) => void;
  setCartQuantity: (dishId: string, quantity: number) => void;
  addToCart: (dishId: string, delta?: number) => void;
  clearCart: () => void;
  createBooking: (includePreOrder: boolean, tableIdOverride?: string) => CreateBookingResult;
  updateBookingPreOrder: (bookingId: string, nextCart: CartEntry[]) => Booking | undefined;
  cancelBooking: (bookingId: string) => void;
  setTableStatus: (tableId: string, status: TableStatus) => void;
  updateKitchenStatus: (bookingId: string, status: KitchenStatus) => void;
  resetDemoData: () => Promise<void>;
}

const DEFAULT_DRAFT: DraftBooking = {
  date: getRelativeDateISO(0),
  timeSlot: '19:00',
  partySize: 4,
  tableId: null,
  guestName: '',
  guestPhone: '',
  notes: '',
};

const BookingContext = createContext<BookingContextValue | null>(null);

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [hydrated, setHydrated] = useState(false);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [tables, setTables] = useState<DiningTable[]>(INITIAL_TABLES);
  const [draft, setDraft] = useState<DraftBooking>(DEFAULT_DRAFT);
  const [cart, setCart] = useState<CartEntry[]>([]);

  useEffect(() => {
    let active = true;
    (async () => {
      const [savedBookings, savedTables] = await Promise.all([loadBookings(), loadTables()]);
      if (!active) return;
      const initialBookings = savedBookings ?? buildSeedBookings();
      const initialTables = savedTables ?? INITIAL_TABLES;
      setBookings(initialBookings);
      setTables(initialTables);
      if (!savedBookings) await saveBookings(initialBookings);
      if (!savedTables) await saveTables(initialTables);
      setHydrated(true);
    })();
    return () => {
      active = false;
    };
  }, []);

  const persistBookings = useCallback((next: Booking[]) => {
    setBookings(next);
    void saveBookings(next);
  }, []);

  const persistTables = useCallback((next: DiningTable[]) => {
    setTables(next);
    void saveTables(next);
  }, []);

  const setDraftField = useCallback(
    <K extends keyof DraftBooking>(key: K, value: DraftBooking[K]) => {
      setDraft((prev) => ({ ...prev, [key]: value }));
    },
    []
  );

  const setCartQuantity = useCallback((dishId: string, quantity: number) => {
    setCart((prev) => {
      const clamped = Math.max(0, Math.min(20, quantity));
      const existing = prev.find((item) => item.dishId === dishId);
      if (clamped === 0) {
        return prev.filter((item) => item.dishId !== dishId);
      }
      if (!existing) {
        return [...prev, { dishId, quantity: clamped }];
      }
      return prev.map((item) =>
        item.dishId === dishId ? { ...item, quantity: clamped } : item
      );
    });
  }, []);

  const addToCart = useCallback((dishId: string, delta = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.dishId === dishId);
      if (!existing) {
        return delta > 0 ? [...prev, { dishId, quantity: delta }] : prev;
      }
      const nextQty = Math.max(0, Math.min(20, existing.quantity + delta));
      if (nextQty === 0) return prev.filter((item) => item.dishId !== dishId);
      return prev.map((item) =>
        item.dishId === dishId ? { ...item, quantity: nextQty } : item
      );
    });
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const createBooking = useCallback(
    (includePreOrder: boolean, tableIdOverride?: string): CreateBookingResult => {
      const targetTableId = tableIdOverride ?? draft.tableId;
      const selectedTable = tables.find((t) => t.id === targetTableId);
      if (!selectedTable) {
        return { error: 'Please select an available table first.' };
      }
      if (!isTableAvailable(selectedTable, draft.date, draft.timeSlot, bookings)) {
        return { error: 'That table was just booked or set to maintenance. Please choose another.' };
      }

      const summary = includePreOrder
        ? calcPreOrderSummary(cart, MENU_ITEMS, draft.timeSlot)
        : calcPreOrderSummary([], MENU_ITEMS, draft.timeSlot);

      const newBooking: Booking = {
        id: `bk_${Date.now()}`,
        confirmationCode: generateConfirmationCode(),
        tableId: selectedTable.id,
        tableNumber: selectedTable.number,
        tableCapacity: selectedTable.capacity,
        date: draft.date,
        timeSlot: draft.timeSlot,
        partySize: draft.partySize,
        guest: {
          name: draft.guestName.trim(),
          phone: draft.guestPhone.trim(),
          notes: draft.notes.trim() || undefined,
        },
        preOrder: summary.items,
        totalUZS: summary.totalUZS,
        prepTimeMins: summary.prepTimeMins,
        kitchenStartAt: summary.kitchenStartAt,
        status: 'Confirmed',
        kitchenStatus: summary.itemCount > 0 ? 'Queued' : 'None',
        createdAt: new Date().toISOString(),
      };

      persistBookings([newBooking, ...bookings]);
      if (includePreOrder) setCart([]);
      setDraft((prev) => ({ ...prev, tableId: null, notes: '' }));
      return { booking: newBooking };
    },
    [bookings, cart, draft, persistBookings, tables]
  );

  const updateBookingPreOrder = useCallback(
    (bookingId: string, nextCart: CartEntry[]): Booking | undefined => {
      let updated: Booking | undefined;
      const next = bookings.map((bk) => {
        if (bk.id !== bookingId) return bk;
        const summary = calcPreOrderSummary(nextCart, MENU_ITEMS, bk.timeSlot);
        updated = {
          ...bk,
          preOrder: summary.items,
          totalUZS: summary.totalUZS,
          prepTimeMins: summary.prepTimeMins,
          kitchenStartAt: summary.kitchenStartAt,
          kitchenStatus:
            summary.itemCount > 0
              ? bk.kitchenStatus === 'None'
                ? 'Queued'
                : bk.kitchenStatus
              : 'None',
        };
        return updated;
      });
      persistBookings(next);
      return updated;
    },
    [bookings, persistBookings]
  );

  const cancelBooking = useCallback(
    (bookingId: string) => {
      const next = bookings.map((bk) =>
        bk.id === bookingId
          ? { ...bk, status: 'Cancelled' as const, kitchenStatus: 'None' as const }
          : bk
      );
      persistBookings(next);
    },
    [bookings, persistBookings]
  );

  const setTableStatus = useCallback(
    (tableId: string, status: TableStatus) => {
      const next = tables.map((t) => (t.id === tableId ? { ...t, status } : t));
      persistTables(next);
    },
    [persistTables, tables]
  );

  const updateKitchenStatus = useCallback(
    (bookingId: string, status: KitchenStatus) => {
      const next = bookings.map((bk) =>
        bk.id === bookingId ? { ...bk, kitchenStatus: status } : bk
      );
      persistBookings(next);
    },
    [bookings, persistBookings]
  );

  const resetDemoData = useCallback(async () => {
    await clearAllStorage();
    const freshBookings = buildSeedBookings();
    persistBookings(freshBookings);
    persistTables(INITIAL_TABLES);
    setCart([]);
    setDraft(DEFAULT_DRAFT);
  }, [persistBookings, persistTables]);

  const cartCount = useMemo(
    () => cart.reduce((acc, item) => acc + item.quantity, 0),
    [cart]
  );

  const value = useMemo<BookingContextValue>(
    () => ({
      hydrated,
      bookings,
      tables,
      draft,
      cart,
      cartCount,
      setDraftField,
      setCartQuantity,
      addToCart,
      clearCart,
      createBooking,
      updateBookingPreOrder,
      cancelBooking,
      setTableStatus,
      updateKitchenStatus,
      resetDemoData,
    }),
    [
      hydrated,
      bookings,
      tables,
      draft,
      cart,
      cartCount,
      setDraftField,
      setCartQuantity,
      addToCart,
      clearCart,
      createBooking,
      updateBookingPreOrder,
      cancelBooking,
      setTableStatus,
      updateKitchenStatus,
      resetDemoData,
    ]
  );

  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>;
}

export function useBookings(): BookingContextValue {
  const ctx = useContext(BookingContext);
  if (!ctx) {
    throw new Error('useBookings must be used inside BookingProvider');
  }
  return ctx;
}
