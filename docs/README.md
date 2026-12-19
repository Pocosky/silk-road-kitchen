# Silk Road Kitchen — Design Docs & Assignment Artifacts

Design artifacts, wireframes, UML diagrams, and submission checklist for **Silk Road Kitchen** (Introduction to IT — Homework 13, IUT).

## Wireframes (`docs/wireframes/`)
- `01-home.png` — Home screen: brand banner, quick actions, signature dishes
- `02-menu.png` — Full menu (9 Uzbek dishes): category chips, search, quick-add
- `03-dish-details.png` — Dish detail modal: photo, ingredients, prep time, quantity stepper
- `04-book-table.png` — Book Table: party size (1–8), date/time slot picker, best-fit table & overlap check
- `05-pre-order.png` — Pre-Order review: item quantities, kitchen-sync start time, 2-hour notice indicator
- `06-booking-confirmed.png` — Confirmation receipt (`SRK-XXXX`) and next steps
- `07-my-bookings.png` — Upcoming & past bookings, edit pre-order, cancel, staff links
- `08-user-flow.png` — End-to-end guest & staff flow diagram

## UML Diagrams (`docs/uml/`)
- `class-diagram.png` (sources: `class-diagram.puml`, `class-diagram.mmd`) — `Customer`, `Booking`, `Table`, `PreOrder`, `OrderItem`, `MenuItem`, enums, `BookingEngine`, filled-diamond compositions, multiplicities, methods, and MVP mapping note.
- `sequence-diagram.png` (sources: `sequence-diagram.puml`, `sequence-diagram.mmd`) — Book a table & pre-order scenario across `:Guest`, `:App`, `:BookingService`, `:Table`, and `:Kitchen`, with `loop` and `alt`/`else` frames.

## Project Planning & Process
- `docs/assignment-checklist.md` — Homework 13 rubric checklist & remaining local steps
- `docs/git-workflow.md` — Feature-branch Git workflow matching `specs/`
- `specs/` — `mission.md`, `tech-stack.md`, `roadmap.md`, and 5 dated feature spec folders (`requirements.md`, `plan.md`, `validation.md`)
