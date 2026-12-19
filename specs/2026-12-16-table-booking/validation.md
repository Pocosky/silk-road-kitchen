# Validation Checklist — Table Booking & Availability Engine

- A confirmed booking at `19:00` blocks `18:00`, `19:00`, and `20:00` on the same table, while `21:00` remains free.
- Cancelled bookings immediately free the slot.
- Tables marked `Maintenance` never appear as selectable.
- Empty guest name or invalid phone shows inline validation feedback.

- [x] `handleConfirmTableOnly` passes `activeTableId` directly via `tableIdOverride`, fixing the stale `draft.tableId` closure bug.
