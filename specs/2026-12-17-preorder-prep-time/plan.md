# Implementation Plan — Pre-Order & Kitchen Prep-Time Sync

1. Implement `calcPreOrderSummary`, `subtractMinutes`, `formatUZS`, and `generateConfirmationCode` in `src/services/bookingEngine.ts`.
2. Build `src/app/preorder.tsx` supporting both new draft bookings and editing an existing booking (`?editBookingId=`).
3. Build `src/app/booking-confirmed.tsx` reading booking data from `BookingContext` by `id` param.
