# Validation Checklist — Staff Console — Tables & Kitchen Queue

- Setting Table 4 to `Maintenance` removes it from Book Table availability immediately.
- Advancing a ticket from `Queued` to `Preparing` persists in `AsyncStorage`.
- Kitchen Queue shows `EmptyState` gracefully if no active pre-orders remain.
