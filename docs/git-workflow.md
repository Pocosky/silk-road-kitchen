# Recommended Git Workflow for Silk Road Kitchen

Run locally after verifying `npm install` and tests:

```bash
git init -b main
git add .gitignore package.json app.json babel.config.js metro.config.js tsconfig.json AGENTS.md README.md assets/ docs/
git commit -m "chore: scaffold Expo SDK 58 app, wireframes, and UML diagrams"

git checkout -b feat/home-and-menu
git add specs/mission.md specs/tech-stack.md specs/roadmap.md specs/2026-12-15-home-and-menu/
git add src/theme/ src/types/ src/data/ src/components/ src/app/_layout.tsx "src/app/(tabs)/_layout.tsx" "src/app/(tabs)/index.tsx" "src/app/(tabs)/menu.tsx" "src/app/dish/[id].tsx"
git commit -m "feat(menu): add home showcase, 9-dish menu filtering, and dish details"
git checkout main && git merge --no-ff feat/home-and-menu

git checkout -b feat/table-booking
git add specs/2026-12-16-table-booking/ src/services/bookingEngine.ts src/services/storage.ts src/context/ "src/app/(tabs)/book.tsx" src/app/booking-confirmed.tsx tests/
git commit -m "feat(booking): add 120-min overlap engine, best-fit seating, and unit tests"
git checkout main && git merge --no-ff feat/table-booking

git checkout -b feat/preorder-prep-time
git add specs/2026-12-17-preorder-prep-time/ src/app/preorder.tsx
git commit -m "feat(preorder): add pre-order review, kitchen-start sync, and 2-hour notice"
git checkout main && git merge --no-ff feat/preorder-prep-time

git checkout -b feat/my-bookings-storage
git add specs/2026-12-18-my-bookings-storage/ "src/app/(tabs)/bookings.tsx"
git commit -m "feat(bookings): add reservation history, edit/cancel flow, and web confirm"
git checkout main && git merge --no-ff feat/my-bookings-storage

git checkout -b feat/staff-management
git add specs/2026-12-19-staff-management/ src/app/manage/
git commit -m "feat(staff): add table status board and kitchen queue console"
git checkout main && git merge --no-ff feat/staff-management

git remote add origin https://github.com/<your-username>/silk-road-kitchen.git
git push -u origin main
```
