# Silk Road Kitchen

An Uzbek restaurant **table reservation & dish pre-order** mobile/web app built with **Expo SDK 58 (React Native 0.88 + Expo Router + TypeScript)** for **Introduction to IT — Homework 13** at Inha University in Tashkent (IUT).

**Student:** Timur (`U2610106`, Group `B304(C)`)

## Key Features
- **Home & Menu:** Brand showcase, signature dishes, **9 authentic Uzbek dishes**, category filters, keyword search, and dish detail modal with ingredients & prep times.
- **Smart Table Booking:** **10 dining tables** (`T1`–`T10`, 2–8 seats across `Terrace`, `Main`, and `Family` zones); **120-minute overlap blocking**; best-fit table allocation; and ±1h alternative slot suggestions.
- **Pre-Order & Kitchen-Start Sync:** Live cart persisted across tabs; **parallel cook time formula** (`longest dish + batch buffer`, `+3 min` per extra dish past 4, capped at `15 min`); automatic `kitchenStartAt` time; and **Chef Malika's 2-hour advance notice indicator**.
- **Accessible Controls (Aziza's Feedback):** Primary action buttons use a minimum height of **56 px** and **18 pt** bold text (`PrimaryButton` default `size="lg"`, Home hero CTA).
- **My Bookings & Offline Persistence:** Stored locally via `AsyncStorage` (`@srk_bookings_v1`, `@srk_tables_v1`) with seed demo data, confirmation codes (`SRK-XXXX`), edit pre-order, and cross-platform cancel confirmation (including Expo Web `globalThis.confirm()` fallback).
- **Staff Consoles:** Table status board (`Available` / `Reserved` / `Maintenance`) and Kitchen Pre-Order Queue (`Queued` → `Preparing` → `Ready` → `Served`).

## Project Structure
```text
silk-road-kitchen/
├── app.json, package.json, tsconfig.json, babel.config.js, metro.config.js
├── AGENTS.md
├── assets/images/          # App icon, splash, favicon, and dish illustrations
├── docs/
│   ├── README.md
│   ├── assignment-checklist.md
│   ├── git-workflow.md
│   ├── wireframes/         # 01-home.png .. 08-user-flow.png
│   └── uml/                # class-diagram & sequence-diagram (.png, .puml, .mmd)
├── specs/
│   ├── mission.md, tech-stack.md, roadmap.md
│   ├── 2026-12-15-home-and-menu/
│   ├── 2026-12-16-table-booking/
│   ├── 2026-12-17-preorder-prep-time/
│   ├── 2026-12-18-my-bookings-storage/
│   └── 2026-12-19-staff-management/
├── src/
│   ├── app/                # Expo Router screens: (tabs)/, dish/[id], preorder, booking-confirmed, manage/
│   ├── components/         # PrimaryButton, DishCard, BookingCard, CategoryChip, StatusBadge, QuantityStepper, EmptyState
│   ├── context/            # BookingContext (React Context + AsyncStorage sync)
│   ├── data/               # restaurant.ts (10 tables, time slots), menu.ts (9 dishes), seedBookings.ts
│   ├── services/           # bookingEngine.ts (pure rules), storage.ts
│   ├── theme/              # colors.ts (warm Silk Road palette)
│   └── types/              # models.ts
└── tests/
    ├── bookingEngine.test.ts
    └── tsconfig.json
```

## Setup & Verification (Node 22.13+ required for Expo SDK 58)
```bash
npm install
npx expo install --fix       # optional: align patch versions if Expo Go warns
npm run test:engine          # pure unit tests via node --experimental-strip-types
npm run typecheck            # TypeScript check for src/
npm run typecheck:tests      # TypeScript check for tests/
npx expo start               # scan QR in Expo Go, or press 'w' for web
```

## Domain Logic Summary
- **Overlap Rule:** A table is unavailable if its status is `Maintenance` or if any `Confirmed` booking on the same date has `|requestedSlot - existingSlot| < 120` minutes.
- **Prep Time Formula:** `longestDishMins + min(15, max(0, itemCount - 4) * 3)` minutes; `kitchenStartAt = max(11:00, arrivalTime - prepTimeMins)`.
- **Pre-Order Advance Notice:** `hasTwoHourNotice(dateISO, timeSlot)` checks whether the booking slot is at least `120` minutes ahead of the current time.
- **UML-to-Code Mapping:** `Table` → `DiningTable`, `Customer` → `GuestInfo`, `OrderItem` → `PreOrderItem`. `PreOrder` fields (`preOrder`, `totalUZS`, `prepTimeMins`, `kitchenStartAt`) live directly on `Booking` for flat JSON storage in `AsyncStorage`.

See `docs/assignment-checklist.md` for remaining local steps (capturing a live app screenshot and pushing to GitHub).
