# Implementation Plan — Table Booking & Availability Engine

1. Populate `RESTAURANT_INFO` and `INITIAL_TABLES` in `src/data/restaurant.ts`.
2. Implement `toMinutes`, `isTableAvailable`, `getAvailableTables`, and `getSuggestedSlots` inside `src/services/bookingEngine.ts`.
3. Build `src/app/(tabs)/book.tsx` with date chips, time slot grid, table selector, and guest contact validation.
