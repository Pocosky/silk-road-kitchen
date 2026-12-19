export type MenuCategory =
  | 'Mains'
  | 'Grill'
  | 'Starters'
  | 'Soups'
  | 'Salads'
  | 'Drinks'
  | 'Desserts';

export type TableZone = 'Main' | 'Terrace' | 'Family';
export type TableStatus = 'Available' | 'Reserved' | 'Maintenance';
export type BookingStatus = 'Confirmed' | 'Cancelled' | 'Completed';
export type KitchenStatus = 'None' | 'Queued' | 'Preparing' | 'Ready' | 'Served';

export interface RestaurantInfo {
  name: string;
  tagline: string;
  city: string;
  addressLabel: string;
  phoneLabel: string;
  openHour: string;
  closeHour: string;
  diningWindowMins: number;
  timeSlots: string[];
}

export interface DiningTable {
  id: string;
  number: number;
  capacity: number;
  zone: TableZone;
  status: TableStatus;
}

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  priceUZS: number;
  prepTimeMins: number;
  description: string;
  ingredients: string[];
  image: number;
  isSignature: boolean;
}

export interface GuestInfo {
  name: string;
  phone: string;
  notes?: string;
}

export interface CartEntry {
  dishId: string;
  quantity: number;
}

export interface PreOrderItem {
  dishId: string;
  dishName: string;
  unitPriceUZS: number;
  prepTimeMins: number;
  quantity: number;
}

export interface Booking {
  id: string;
  confirmationCode: string;
  tableId: string;
  tableNumber: number;
  tableCapacity: number;
  date: string; // YYYY-MM-DD
  timeSlot: string; // HH:MM
  partySize: number;
  guest: GuestInfo;
  preOrder: PreOrderItem[];
  totalUZS: number;
  prepTimeMins: number;
  kitchenStartAt: string; // HH:MM or ''
  status: BookingStatus;
  kitchenStatus: KitchenStatus;
  createdAt: string;
}

export interface DraftBooking {
  date: string;
  timeSlot: string;
  partySize: number;
  tableId: string | null;
  guestName: string;
  guestPhone: string;
  notes: string;
}

export interface PreOrderSummary {
  items: PreOrderItem[];
  itemCount: number;
  totalUZS: number;
  longestDishMins: number;
  batchBufferMins: number;
  prepTimeMins: number;
  kitchenStartAt: string;
}
