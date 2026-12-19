import type { DiningTable, RestaurantInfo } from '@/types/models';

export const RESTAURANT_INFO: RestaurantInfo = {
  name: 'Silk Road Kitchen',
  tagline: 'Reserve your table. Pre-order before arrival.',
  city: 'Tashkent',
  addressLabel: 'Demo Prototype Location — Tashkent, Uzbekistan',
  phoneLabel: 'Demo contact (MVP, no server backend)',
  openHour: '11:00',
  closeHour: '23:00',
  diningWindowMins: 120,
  timeSlots: [
    '11:00',
    '12:00',
    '13:00',
    '14:00',
    '15:00',
    '16:00',
    '17:00',
    '18:00',
    '19:00',
    '20:00',
    '21:00',
    '22:00',
  ],
};

export const INITIAL_TABLES: DiningTable[] = [
  { id: 'T1', number: 1, capacity: 2, zone: 'Terrace', status: 'Available' },
  { id: 'T2', number: 2, capacity: 2, zone: 'Terrace', status: 'Available' },
  { id: 'T3', number: 3, capacity: 2, zone: 'Main', status: 'Available' },
  { id: 'T4', number: 4, capacity: 4, zone: 'Main', status: 'Available' },
  { id: 'T5', number: 5, capacity: 4, zone: 'Main', status: 'Available' },
  { id: 'T6', number: 6, capacity: 4, zone: 'Terrace', status: 'Available' },
  { id: 'T7', number: 7, capacity: 6, zone: 'Family', status: 'Available' },
  { id: 'T8', number: 8, capacity: 6, zone: 'Family', status: 'Available' },
  { id: 'T9', number: 9, capacity: 8, zone: 'Family', status: 'Available' },
  { id: 'T10', number: 10, capacity: 8, zone: 'Family', status: 'Available' },
];
