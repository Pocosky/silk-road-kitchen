# Requirements — Pre-Order & Kitchen Prep-Time Sync

- Calculate subtotal in UZS (`price * quantity`).
- Model parallel kitchen stations: `prepTimeMins = max(item.prepTimeMins) + batchBuffer`, where `batchBuffer` adds 3 min per extra dish beyond 4 plates (capped at 15 min).
- Derive recommended `kitchenStartAt = arrivalTime - prepTimeMins` (clamped at `11:00`).
- Allow skipping pre-order (`Confirm Table Only`) or attaching dishes before saving.
- Generate confirmation code `SRK-XXXX` and display receipt screen.
