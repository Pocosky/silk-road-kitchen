import type {
  Booking,
  CartEntry,
  DiningTable,
  MenuItem,
  PreOrderItem,
  PreOrderSummary,
} from '@/types/models';

export const OVERLAP_MINUTES = 120;
export const MIN_PREORDER_NOTICE_MINS = 120;
const BATCH_BUFFER_THRESHOLD = 4;
const BATCH_BUFFER_PER_EXTRA = 3;
const BATCH_BUFFER_MAX = 15;
const OPEN_MINUTES = 11 * 60; // 11:00

export function toMinutes(timeHHMM: string): number {
  const [h, m] = timeHHMM.split(':').map((part) => Number.parseInt(part, 10));
  if (Number.isNaN(h) || Number.isNaN(m)) {
    return 0;
  }
  return h * 60 + m;
}

export function fromMinutes(totalMins: number): string {
  const clamped = Math.max(0, Math.min(23 * 60 + 59, Math.round(totalMins)));
  const hh = String(Math.floor(clamped / 60)).padStart(2, '0');
  const mm = String(clamped % 60).padStart(2, '0');
  return `${hh}:${mm}`;
}

export function subtractMinutes(timeHHMM: string, mins: number): string {
  const start = Math.max(OPEN_MINUTES, toMinutes(timeHHMM) - mins);
  return fromMinutes(start);
}

export function getRelativeDateISO(offsetDays: number): string {
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  d.setDate(d.getDate() + offsetDays);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function formatDateLabel(dateISO: string): string {
  const today = getRelativeDateISO(0);
  const tomorrow = getRelativeDateISO(1);
  if (dateISO === today) return 'Today';
  if (dateISO === tomorrow) return 'Tomorrow';
  const [y, m, d] = dateISO.split('-').map((v) => Number.parseInt(v, 10));
  const dt = new Date(y, m - 1, d);
  const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${weekdays[dt.getDay()]}, ${months[dt.getMonth()]} ${d}`;
}

export function formatUZS(amount: number): string {
  const formatted = Math.round(amount)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return `${formatted} UZS`;
}

export function isTableAvailable(
  table: DiningTable,
  date: string,
  timeSlot: string,
  bookings: Booking[],
  ignoreBookingId?: string
): boolean {
  if (table.status === 'Maintenance') {
    return false;
  }
  const reqMins = toMinutes(timeSlot);
  for (const bk of bookings) {
    if (bk.id === ignoreBookingId) continue;
    if (bk.status !== 'Confirmed') continue;
    if (bk.tableId !== table.id || bk.date !== date) continue;
    const bkMins = toMinutes(bk.timeSlot);
    if (Math.abs(reqMins - bkMins) < OVERLAP_MINUTES) {
      return false;
    }
  }
  return true;
}

export function getAvailableTables(
  tables: DiningTable[],
  bookings: Booking[],
  partySize: number,
  date: string,
  timeSlot: string,
  ignoreBookingId?: string
): DiningTable[] {
  return tables
    .filter((t) => t.capacity >= partySize && isTableAvailable(t, date, timeSlot, bookings, ignoreBookingId))
    .sort((a, b) => a.capacity - b.capacity || a.number - b.number);
}

export function getSuggestedSlots(
  tables: DiningTable[],
  bookings: Booking[],
  partySize: number,
  date: string,
  requestedSlot: string,
  allSlots: string[]
): string[] {
  const reqMins = toMinutes(requestedSlot);
  return allSlots
    .filter((slot) => slot !== requestedSlot)
    .filter((slot) => getAvailableTables(tables, bookings, partySize, date, slot).length > 0)
    .sort((a, b) => Math.abs(toMinutes(a) - reqMins) - Math.abs(toMinutes(b) - reqMins))
    .slice(0, 3);
}

export function calcPreOrderSummary(
  cart: CartEntry[],
  menu: MenuItem[],
  arrivalTimeSlot: string
): PreOrderSummary {
  const menuMap = new Map<string, MenuItem>();
  for (const dish of menu) {
    menuMap.set(dish.id, dish);
  }

  const items: PreOrderItem[] = [];
  let itemCount = 0;
  let totalUZS = 0;
  let longestDishMins = 0;

  for (const entry of cart) {
    if (entry.quantity <= 0) continue;
    const dish = menuMap.get(entry.dishId);
    if (!dish) continue;
    items.push({
      dishId: dish.id,
      dishName: dish.name,
      unitPriceUZS: dish.priceUZS,
      prepTimeMins: dish.prepTimeMins,
      quantity: entry.quantity,
    });
    itemCount += entry.quantity;
    totalUZS += dish.priceUZS * entry.quantity;
    if (dish.prepTimeMins > longestDishMins) {
      longestDishMins = dish.prepTimeMins;
    }
  }

  const extraItems = Math.max(0, itemCount - BATCH_BUFFER_THRESHOLD);
  const batchBufferMins =
    itemCount > 0 ? Math.min(BATCH_BUFFER_MAX, extraItems * BATCH_BUFFER_PER_EXTRA) : 0;
  const prepTimeMins = itemCount > 0 ? longestDishMins + batchBufferMins : 0;
  const kitchenStartAt =
    itemCount > 0 && arrivalTimeSlot ? subtractMinutes(arrivalTimeSlot, prepTimeMins) : '';

  return {
    items,
    itemCount,
    totalUZS,
    longestDishMins,
    batchBufferMins,
    prepTimeMins,
    kitchenStartAt,
  };
}

export function generateConfirmationCode(): string {
  const num = 1000 + Math.floor(Math.random() * 9000);
  return `SRK-${num}`;
}

export function isValidGuestContact(name: string, phone: string): boolean {
  const cleanName = name.trim();
  const digits = phone.replace(/\D/g, '');
  return cleanName.length >= 2 && digits.length >= 7;
}

export function getMinutesUntilSlot(
  dateISO: string,
  timeSlot: string,
  now: Date = new Date()
): number {
  const [y, m, d] = dateISO.split('-').map((v) => Number.parseInt(v, 10));
  const [hh, mm] = timeSlot.split(':').map((v) => Number.parseInt(v, 10));
  if ([y, m, d, hh, mm].some((n) => Number.isNaN(n))) {
    return 0;
  }
  const slotDate = new Date(y, m - 1, d, hh, mm, 0, 0);
  return Math.floor((slotDate.getTime() - now.getTime()) / 60000);
}

export function hasTwoHourNotice(
  dateISO: string,
  timeSlot: string,
  now: Date = new Date()
): boolean {
  return getMinutesUntilSlot(dateISO, timeSlot, now) >= MIN_PREORDER_NOTICE_MINS;
}
