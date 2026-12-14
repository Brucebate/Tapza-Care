import { getPatientName, setPatientName, storage } from './mmkv';

export type BookingCategory = 'consult' | 'labTests' | 'vaccine';
export type BookingSyncStatus = 'pending_sync' | 'confirmed' | 'sync_failed';
export type ReminderSlot = 'morning' | 'afternoon' | 'night';
export type FamilyRelation = 'self' | 'parent' | 'spouse' | 'child';

export interface CareBooking {
  id: string;
  doctorId?: string;
  title: string;
  subtitle: string;
  category: BookingCategory;
  patientName: string;
  dateISO?: string;
  dateLabel?: string;
  slot: string;
  originalFee: number;
  finalFee: number;
  promoCodeApplied?: string;
  status?: BookingSyncStatus;
  serverRef?: string;
  syncError?: string;
}

export interface MedicineReminder {
  id: string;
  medicineName: string;
  slot: ReminderSlot;
  takenToday: boolean;
  lastTakenLabel?: string;
}

export interface FamilyMember {
  id: string;
  name: string;
  relation: FamilyRelation;
}

export interface SavedPrescription {
  id: string;
  title: string;
  doctorName: string;
  scheduleNote: string;
}

const Keys = {
  bookings: 'tapza.bookings',
  reminders: 'tapza.reminders',
  remindersSeeded: 'tapza.remindersSeeded',
  familyMembers: 'tapza.familyMembers',
  activeMemberId: 'tapza.activeMemberId',
  prescriptions: 'tapza.prescriptions',
  promoApplied: 'tapza.promo.tapza20',
} as const;

export const PROMO_CODE = 'TAPZA20';
export const PROMO_DISCOUNT_RATE = 0.2;

function readJson<T>(key: string, fallback: T): T {
  const raw = storage.getString(key);
  if (!raw) {
    return fallback;
  }
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T): void {
  storage.set(key, JSON.stringify(value));
}

function createId(prefix: string): string {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
}

// Promo
export function isPromoApplied(): boolean {
  return storage.getBoolean(Keys.promoApplied) ?? false;
}

export function setPromoApplied(applied: boolean): boolean {
  storage.set(Keys.promoApplied, applied);
  return applied;
}

export function calculateDiscountedFee(
  fee: number,
  category: BookingCategory,
  promoActive: boolean,
): number {
  if (promoActive && category === 'labTests') {
    return Math.round(fee * (1 - PROMO_DISCOUNT_RATE));
  }
  return fee;
}

// Bookings
type BookingsListener = (bookings: CareBooking[]) => void;
const bookingListeners = new Set<BookingsListener>();

function notifyBookingsListeners(next: CareBooking[]): void {
  bookingListeners.forEach(listener => listener(next));
}

export function subscribeBookings(listener: BookingsListener): () => void {
  bookingListeners.add(listener);
  return () => {
    bookingListeners.delete(listener);
  };
}

export function getBookings(): CareBooking[] {
  return readJson<CareBooking[]>(Keys.bookings, []);
}

export function addBooking(input: Omit<CareBooking, 'id'>): CareBooking[] {
  const current = getBookings();
  const next: CareBooking[] = [
    { id: createId('bk'), status: 'confirmed', ...input },
    ...current,
  ];
  writeJson(Keys.bookings, next);
  notifyBookingsListeners(next);
  return next;
}

export function addOptimisticBooking(
  input: Omit<CareBooking, 'id' | 'status'>,
): { booking: CareBooking; all: CareBooking[] } {
  const current = getBookings();
  const booking: CareBooking = {
    id: createId('bk'),
    status: 'pending_sync',
    ...input,
  };
  const next: CareBooking[] = [booking, ...current];
  writeJson(Keys.bookings, next);
  notifyBookingsListeners(next);
  return { booking, all: next };
}

export function updateBookingStatus(
  id: string,
  patch: Partial<Pick<CareBooking, 'status' | 'serverRef' | 'syncError'>>,
): CareBooking[] {
  const next = getBookings().map(item =>
    item.id === id ? { ...item, ...patch } : item,
  );
  writeJson(Keys.bookings, next);
  notifyBookingsListeners(next);
  return next;
}

export function removeBooking(id: string): CareBooking[] {
  const next = getBookings().filter(item => item.id !== id);
  writeJson(Keys.bookings, next);
  notifyBookingsListeners(next);
  return next;
}

export function isSlotBooked(
  title: string,
  dateISO: string,
  slot: string,
): boolean {
  return getBookings().some(
    item =>
      item.title === title &&
      item.dateISO === dateISO &&
      item.slot === slot &&
      item.status !== 'sync_failed',
  );
}

// Reminders
const DEFAULT_REMINDERS: MedicineReminder[] = [
  {
    id: 'rem_default_1',
    medicineName: 'Metformin 500mg',
    slot: 'morning',
    takenToday: false,
  },
  {
    id: 'rem_default_2',
    medicineName: 'Atorvastatin 10mg',
    slot: 'night',
    takenToday: false,
  },
];

export function getReminders(): MedicineReminder[] {
  const seeded = storage.getBoolean(Keys.remindersSeeded) ?? false;
  if (!seeded) {
    storage.set(Keys.remindersSeeded, true);
    writeJson(Keys.reminders, DEFAULT_REMINDERS);
    return DEFAULT_REMINDERS;
  }
  return readJson<MedicineReminder[]>(Keys.reminders, []);
}

export function addReminder(input: {
  medicineName: string;
  slot: ReminderSlot;
}): MedicineReminder[] {
  const current = getReminders();
  const next: MedicineReminder[] = [
    {
      id: createId('rem'),
      medicineName: input.medicineName.trim(),
      slot: input.slot,
      takenToday: false,
    },
    ...current,
  ];
  writeJson(Keys.reminders, next);
  return next;
}

export function toggleReminderTaken(id: string): MedicineReminder[] {
  const nowLabel = new Date().toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });
  const next = getReminders().map(item => {
    if (item.id !== id) {
      return item;
    }
    const nextTaken = !item.takenToday;
    return {
      ...item,
      takenToday: nextTaken,
      lastTakenLabel: nextTaken ? nowLabel : undefined,
    };
  });
  writeJson(Keys.reminders, next);
  return next;
}

export function removeReminder(id: string): MedicineReminder[] {
  const next = getReminders().filter(item => item.id !== id);
  writeJson(Keys.reminders, next);
  return next;
}

// Family Members
export function getFamilyMembers(): FamilyMember[] {
  const stored = readJson<FamilyMember[]>(Keys.familyMembers, []);
  const primaryName = getPatientName();
  if (stored.length === 0) {
    const initial: FamilyMember[] = primaryName
      ? [{ id: 'fam_self', name: primaryName, relation: 'self' }]
      : [];
    if (initial.length > 0) {
      writeJson(Keys.familyMembers, initial);
      storage.set(Keys.activeMemberId, 'fam_self');
    }
    return initial;
  }
  return stored;
}

export function getActiveMemberId(): string {
  return storage.getString(Keys.activeMemberId) ?? 'fam_self';
}

export function addFamilyMember(input: {
  name: string;
  relation: FamilyRelation;
}): FamilyMember[] {
  const current = getFamilyMembers();
  const newMember: FamilyMember = {
    id: createId('fam'),
    name: input.name.trim(),
    relation: input.relation,
  };
  const next = [...current, newMember];
  writeJson(Keys.familyMembers, next);
  storage.set(Keys.activeMemberId, newMember.id);
  setPatientName(newMember.name);
  return next;
}

export function selectFamilyMember(id: string): FamilyMember | undefined {
  const members = getFamilyMembers();
  const found = members.find(member => member.id === id);
  if (found) {
    storage.set(Keys.activeMemberId, found.id);
    setPatientName(found.name);
  }
  return found;
}

// Prescriptions
export function getPrescriptions(): SavedPrescription[] {
  return readJson<SavedPrescription[]>(Keys.prescriptions, []);
}

export function addPrescription(
  input: Omit<SavedPrescription, 'id'>,
): SavedPrescription[] {
  const current = getPrescriptions();
  const next: SavedPrescription[] = [
    { id: createId('rx'), ...input },
    ...current,
  ];
  writeJson(Keys.prescriptions, next);
  return next;
}

export function removePrescription(id: string): SavedPrescription[] {
  const next = getPrescriptions().filter(item => item.id !== id);
  writeJson(Keys.prescriptions, next);
  return next;
}
