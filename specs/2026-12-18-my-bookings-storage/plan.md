# Implementation Plan — My Bookings & AsyncStorage Persistence

1. Build `src/services/storage.ts` wrapping `AsyncStorage.getItem`/`setItem` with typed JSON helpers.
2. Hydrate `BookingContext` on mount and persist changes whenever bookings or tables mutate.
3. Implement `src/app/(tabs)/bookings.tsx` with segmented toggle, `BookingCard`, cancel dialog, and `Reset Demo Data` control.
