# Implementation Plan — Home & Menu Discovery

1. Define `MenuItem` and `MenuCategory` in `src/types/models.ts`.
2. Create `src/data/menu.ts` referencing static `assets/images/*.png` files.
3. Build reusable `DishCard`, `CategoryChip`, `QuantityStepper`, and `PrimaryButton` components.
4. Wire Expo Router tabs in `src/app/(tabs)/` and dynamic route `src/app/dish/[id].tsx`.
