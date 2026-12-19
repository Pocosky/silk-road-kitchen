# Tech Stack — Silk Road Kitchen (MVP)

- **Framework:** Expo SDK `~58.0.0`, React `19.3.0`, React Native `0.88.1`
- **Navigation:** `expo-router ~58.0.0` with file-based routes under `src/app/` and static web export (`web.output: "static"`)
- **UI & Icons:** `@expo/vector-icons ^15.0.0`, `react-native-safe-area-context ~5.10.1`, `react-native-screens ~4.30.0`, `expo-status-bar ~58.0.0`
- **Language & Tooling:** TypeScript `~5.8.3` (strict mode, `allowImportingTsExtensions: true`, `noEmit: true`), `@types/node ^22.15.0`, Node `22.13+`
- **Storage:** `@react-native-async-storage/async-storage ^2.2.0` (`@srk_bookings_v1`, `@srk_tables_v1`)
- **Testing:** Pure TypeScript engine (`src/services/bookingEngine.ts`) executed directly with `node --experimental-strip-types tests/bookingEngine.test.ts`

## UML-to-Code Mapping
| UML Class (`docs/uml/`) | TypeScript MVP (`src/types/models.ts`) |
| --- | --- |
| `Customer` | `GuestInfo` (fields stored on `Booking.guest`) |
| `Table` | `DiningTable` (`T1`–`T10`, `capacity` = `seats`, zones `Terrace`/`Main`/`Family`) |
| `PreOrder` | Embedded fields on `Booking` (`preOrder`, `totalUZS`, `prepTimeMins`, `kitchenStartAt`) |
| `OrderItem` | `PreOrderItem` (`dishId`, `dishName`, `unitPriceUZS`, `prepTimeMins`, `quantity`) |
| `MenuItem` | `MenuItem` (`src/data/menu.ts`, 9 dishes) |
| `BookingEngine` | Pure functions in `src/services/bookingEngine.ts` |
