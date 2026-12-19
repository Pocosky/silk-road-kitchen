import assert from 'node:assert/strict';
import {
  calcPreOrderSummary,
  formatUZS,
  getAvailableTables,
  isTableAvailable,
  getMinutesUntilSlot,
  hasTwoHourNotice,
  isValidGuestContact,
  MIN_PREORDER_NOTICE_MINS,
  subtractMinutes,
} from '../src/services/bookingEngine.ts';
import type { Booking, DiningTable, MenuItem } from '../src/types/models.ts';

const tables: DiningTable[] = [
  { id: 'T1', number: 1, capacity: 2, zone: 'Terrace', status: 'Available' },
  { id: 'T4', number: 4, capacity: 4, zone: 'Main', status: 'Available' },
  { id: 'T7', number: 7, capacity: 6, zone: 'Family', status: 'Available' },
  { id: 'T9', number: 9, capacity: 8, zone: 'Family', status: 'Maintenance' },
];

const existing: Booking[] = [
  {
    id: 'bk1',
    confirmationCode: 'SRK-1001',
    tableId: 'T4',
    tableNumber: 4,
    tableCapacity: 4,
    date: '2026-12-20',
    timeSlot: '19:00',
    partySize: 4,
    guest: { name: 'Timur', phone: '+998901234567' },
    preOrder: [],
    totalUZS: 0,
    prepTimeMins: 0,
    kitchenStartAt: '',
    status: 'Confirmed',
    kitchenStatus: 'None',
    createdAt: '2026-12-19T10:00:00Z',
  },
];

// 1. Format UZS
assert.equal(formatUZS(45000), '45,000 UZS');
assert.equal(formatUZS(144000), '144,000 UZS');

// 2. Overlap rule (120 min window)
assert.equal(isTableAvailable(tables[1], '2026-12-20', '18:00', existing), false);
assert.equal(isTableAvailable(tables[1], '2026-12-20', '19:00', existing), false);
assert.equal(isTableAvailable(tables[1], '2026-12-20', '20:00', existing), false);
assert.equal(isTableAvailable(tables[1], '2026-12-20', '21:00', existing), true);
assert.equal(isTableAvailable(tables[3], '2026-12-20', '19:00', existing), false); // Maintenance

// 3. Best-fit sorting
const freeFor4 = getAvailableTables(tables, existing, 4, '2026-12-20', '19:00');
assert.deepEqual(freeFor4.map((t) => t.id), ['T7']);

// 4. Parallel cooking time + batch buffer
const mockMenu: MenuItem[] = [
  { id: 'plov', name: 'Wedding Plov', category: 'Mains', priceUZS: 45000, prepTimeMins: 60, description: '', ingredients: [], image: 0, isSignature: true },
  { id: 'lagman', name: 'Hand-pulled Lagman', category: 'Mains', priceUZS: 42000, prepTimeMins: 35, description: '', ingredients: [], image: 0, isSignature: true },
  { id: 'tea', name: 'Green Tea', category: 'Drinks', priceUZS: 12000, prepTimeMins: 5, description: '', ingredients: [], image: 0, isSignature: false },
];

const s1 = calcPreOrderSummary(
  [
    { dishId: 'plov', quantity: 2 },
    { dishId: 'lagman', quantity: 1 },
    { dishId: 'tea', quantity: 1 },
  ],
  mockMenu,
  '19:00'
);
assert.equal(s1.totalUZS, 144000);
assert.equal(s1.prepTimeMins, 60);
assert.equal(s1.batchBufferMins, 0);
assert.equal(s1.kitchenStartAt, '18:00');

const s2 = calcPreOrderSummary([{ dishId: 'plov', quantity: 6 }], mockMenu, '19:00');
assert.equal(s2.batchBufferMins, 6);
assert.equal(s2.prepTimeMins, 66);
assert.equal(s2.kitchenStartAt, '17:54');

// 5. Open-hour clamp + contact check
assert.equal(subtractMinutes('11:30', 60), '11:00');
assert.equal(isValidGuestContact('Timur', '+998 90 123 45 67'), true);
assert.equal(isValidGuestContact('T', '123'), false);

// 6. Chef Malika's 2-hour pre-order notice rule
assert.equal(MIN_PREORDER_NOTICE_MINS, 120);
const fixedNow = new Date(2026, 11, 19, 17, 0, 0); // Dec 19, 2026 17:00 local
assert.equal(getMinutesUntilSlot('2026-12-19', '19:00', fixedNow), 120);
assert.equal(hasTwoHourNotice('2026-12-19', '19:00', fixedNow), true);
assert.equal(hasTwoHourNotice('2026-12-19', '18:59', fixedNow), false);
assert.equal(hasTwoHourNotice('2026-12-19', '18:00', fixedNow), false);
assert.equal(hasTwoHourNotice('2026-12-20', '12:00', fixedNow), true);

console.log('All bookingEngine assertions passed.');
