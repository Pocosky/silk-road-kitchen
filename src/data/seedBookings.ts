import type { Booking } from '@/types/models';
import { getRelativeDateISO } from '@/services/bookingEngine';

export function buildSeedBookings(): Booking[] {
  const today = getRelativeDateISO(0);
  const tomorrow = getRelativeDateISO(1);
  const past = getRelativeDateISO(-4);

  return [
    {
      id: 'bk_seed_1',
      confirmationCode: 'SRK-4821',
      tableId: 'T4',
      tableNumber: 4,
      tableCapacity: 4,
      date: today,
      timeSlot: '19:00',
      partySize: 4,
      guest: {
        name: 'Timur',
        phone: '+998 90 123 45 67',
        notes: 'Window table if possible',
      },
      preOrder: [
        {
          dishId: 'plov',
          dishName: 'Wedding Plov',
          unitPriceUZS: 45000,
          prepTimeMins: 60,
          quantity: 2,
        },
        {
          dishId: 'lagman',
          dishName: 'Hand-pulled Lagman',
          unitPriceUZS: 42000,
          prepTimeMins: 35,
          quantity: 1,
        },
        {
          dishId: 'green_tea',
          dishName: 'Green Tea',
          unitPriceUZS: 12000,
          prepTimeMins: 5,
          quantity: 1,
        },
      ],
      totalUZS: 144000,
      prepTimeMins: 60,
      kitchenStartAt: '18:00',
      status: 'Confirmed',
      kitchenStatus: 'Queued',
      createdAt: new Date().toISOString(),
    },
    {
      id: 'bk_seed_2',
      confirmationCode: 'SRK-3910',
      tableId: 'T7',
      tableNumber: 7,
      tableCapacity: 6,
      date: tomorrow,
      timeSlot: '13:00',
      partySize: 5,
      guest: {
        name: 'Family Lunch',
        phone: '+998 90 555 01 19',
      },
      preOrder: [],
      totalUZS: 0,
      prepTimeMins: 0,
      kitchenStartAt: '',
      status: 'Confirmed',
      kitchenStatus: 'None',
      createdAt: new Date().toISOString(),
    },
    {
      id: 'bk_seed_3',
      confirmationCode: 'SRK-2104',
      tableId: 'T2',
      tableNumber: 2,
      tableCapacity: 2,
      date: past,
      timeSlot: '20:00',
      partySize: 2,
      guest: {
        name: 'Timur',
        phone: '+998 90 123 45 67',
      },
      preOrder: [],
      totalUZS: 0,
      prepTimeMins: 0,
      kitchenStartAt: '',
      status: 'Cancelled',
      kitchenStatus: 'None',
      createdAt: new Date().toISOString(),
    },
  ];
}
