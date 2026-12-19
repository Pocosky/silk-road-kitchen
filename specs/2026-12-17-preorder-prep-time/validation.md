# Validation Checklist — Pre-Order & Kitchen Prep-Time Sync

- 2x Plov (60m) + 1x Lagman (35m) + 1x Green Tea (5m) totals `144,000 UZS`, `60 min` prep, `kitchenStartAt = 18:00` for a `19:00` booking.
- 6 dishes apply a `6 min` batch buffer (`(6 - 4) * 3`).
- Confirming clears the active pre-order cart and navigates to Confirmation with `SRK-XXXX`.

- [x] Chef Malika's 2-hour advance notice rule (`MIN_PREORDER_NOTICE_MINS = 120`, `hasTwoHourNotice`) is surfaced in `src/app/preorder.tsx` and tested in `tests/bookingEngine.test.ts`.
