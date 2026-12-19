# Homework 13 Assignment Checklist — Silk Road Kitchen

Student: **Timur** (`U2610106`, Group `B304(C)`), SOCIE, Inha University in Tashkent

## Completed in This Repository
- [x] **Single clean app architecture (`src/app/`)** — removed duplicate legacy `app/`, unused Version A modules (`BigButton`, `TabIcon`, `constants/theme`, `AppContext`, `data/tables`, `bookingService`), duplicate `docs/{mission,roadmap,tech-stack}.md`, and conflicting Version A spec folders.
- [x] **Wireframes (`docs/wireframes/01-home.png` .. `08-user-flow.png`)** — all 8 PNGs organized and renamed consistently (`05-pre-order.png`).
- [x] **UML Class Diagram (`docs/uml/class-diagram.{png,puml,mmd}`)** — Customer, Booking, Table, PreOrder, OrderItem, MenuItem, enums, `BookingEngine`, filled-diamond compositions, multiplicities, methods, and MVP mapping note.
- [x] **UML Sequence Diagram (`docs/uml/sequence-diagram.{png,puml,mmd}`)** — `:Guest`, `:App`, `:BookingService`, `:Table`, `:Kitchen` with `loop` and `alt`/`else` frames, table availability check, and Chef Malika's 2-hour notice rule.
- [x] **Stakeholder feedback implemented**:
  - Owner **Dilshod**: 120-min overlap blocking, best-fit seating across 10 tables (`Terrace`, `Main`, `Family`), `SRK-XXXX` code, live table status board.
  - Head Chef **Malika**: parallel prep time + batch buffer, `kitchenStartAt` time, and 2-hour advance notice indicator (`hasTwoHourNotice`).
  - Frequent Diner **Aziza**: minimum **56 px** tall primary buttons with **18 pt** bold text (`PrimaryButton` default `size="lg"`, Home hero CTA) + 1-tap quick-add.
- [x] **Bug fixes applied**:
  - Stale `draft.tableId` closure fixed via `tableIdOverride` in `BookingContext.createBooking()`.
  - Expo Web cancel dialog fixed with `Platform.OS === 'web'` `globalThis.confirm()` fallback in `src/app/(tabs)/bookings.tsx`.
  - `package.json` aligned to Expo SDK 58 (`react-native-safe-area-context: ~5.10.1`, `@types/node: ^22.15.0`).
  - `tsconfig.json` and `tests/tsconfig.json` updated (`allowImportingTsExtensions: true`, `noEmit: true`, `types: ["node"]`).
- [x] **Specs & unit tests** — 5 dated feature specs under `specs/2026-12-15-*` .. `2026-12-19-*` and expanded `tests/bookingEngine.test.ts` (including 2-hour notice rule).

## Remaining Local Steps Before eClass Submission
- [ ] Run `npm install` (and `npx expo install --fix` if Expo Go prompts for any SDK 58 patch bump).
- [ ] Run `npm run test:engine`, `npm run typecheck`, and `npm run typecheck:tests`.
- [ ] Start the app (`npx expo start`), verify in Expo Go or Web (`w`), and take a real screenshot for submission.
- [ ] Initialize Git using `docs/git-workflow.md` and push to your public GitHub repository.
- [ ] Upload the required deliverables / link to eClass.
