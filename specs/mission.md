# Mission — Silk Road Kitchen

**One-liner:** A fast, warm, and accessible Expo mobile/web app allowing guests at **Silk Road Kitchen (Tashkent)** to reserve a dining table and pre-order authentic Uzbek dishes so meals arrive fresh upon seating.

## Stakeholders & Key Requirements
1. **Dilshod (Owner):** Prevent double-bookings via a 120-minute overlap window, assign best-fit seating across 10 tables (`Terrace`, `Main`, `Family`), issue `SRK-XXXX` codes, and provide a live table board.
2. **Malika (Head Chef):** Compute parallel cook time with batch buffering (`+3 min` per extra dish past 4, max `15 min`), show exact `kitchenStartAt` times, and highlight a **2-hour advance notice rule** (`MIN_PREORDER_NOTICE_MINS = 120`).
3. **Aziza (Frequent Diner):** Large, readable controls (**56 px minimum height, 18 pt text** on primary buttons), minimal taps, clear confirmation receipts, and easy pre-order editing.

## Out of Scope for MVP
- Online payments (Click / Payme)
- User authentication / cloud backend / SMS OTP
- Live delivery tracking or multi-branch inventory
