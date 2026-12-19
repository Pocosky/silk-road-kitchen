# Validation Checklist — My Bookings & AsyncStorage Persistence

- Closing and reopening the app keeps newly created and cancelled bookings intact.
- Editing pre-order recalculates `totalUZS`, `prepTimeMins`, and `kitchenStartAt`.
- Cancelled booking disappears from Kitchen Queue and releases its table.

- [x] Web cancellation fallback (`Platform.OS === 'web'` with `globalThis.confirm`) added in `src/app/(tabs)/bookings.tsx`.
