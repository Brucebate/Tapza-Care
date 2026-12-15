import type { Prescription } from '../types/api';
import { getPatientName, setPatientName, storage } from './mmkv';

export type BookingCategory = 'consult' | 'labTests' | 'vaccine';
export type BookingSyncStatus = 'pending_sync' | 'confirmed' | 'sync_failed';
export type ReminderSlot = 'morning' | 'afternoon' | 'night';
export type FamilyRelation = 'self' | 'parent' | 'spouse' | 'child';

export interface CareBooking {
  id: string;
  doctorId?: string;
  slotId?: string;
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

export interface MedicineDose {
  slot: ReminderSlot;
  instruction: string;
  takenToday: boolean;
  takenAtLabel?: string;
}

export interface PrescribedMedicine {
  id: string;
  name: string;
  dosage: string;
  days?: number;
  doses: MedicineDose[];
}

export interface SavedPrescription {
  id: string;
  title: string;
  doctorName: string;
  clinicName?: string;
  specialty?: string;
  issuedAt?: string;
  issuedDateLabel?: string;
  scheduleNote: string;
  medicines: PrescribedMedicine[];
}

const Keys = {
  bookings: 'tapza.bookings',
  reminders: 'tapza.reminders',
  remindersSeeded: 'tapza.remindersSeeded',
  familyMembers: 'tapza.familyMembers',
  activeMemberId: 'tapza.activeMemberId',
  prescriptions: 'tapza.prescriptions',
  prescriptionsSeeded: 'tapza.prescriptionsSeeded',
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

export function clearAllBookings(): CareBooking[] {
  storage.remove(Keys.bookings);
  notifyBookingsListeners([]);
  return [];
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
export interface AddPrescriptionInput {
  title: string;
  doctorName: string;
  specialty?: string;
  issuedDateLabel?: string;
  scheduleNote: string;
  medicines?: PrescribedMedicine[];
}

type PrescriptionsListener = (prescriptions: SavedPrescription[]) => void;
const prescriptionListeners = new Set<PrescriptionsListener>();

function notifyPrescriptionsListeners(next: SavedPrescription[]): void {
  prescriptionListeners.forEach(listener => listener(next));
}

export function subscribePrescriptions(
  listener: PrescriptionsListener,
): () => void {
  prescriptionListeners.add(listener);
  return () => {
    prescriptionListeners.delete(listener);
  };
}

const DEFAULT_PRESCRIPTIONS: SavedPrescription[] = [
  {
    id: 'rx_default_1',
    title: 'Hypertension & Lipid Control',
    doctorName: 'Dr. Rahul Sharma',
    specialty: 'Cardiologist',
    issuedDateLabel: '10 Dec 2026',
    scheduleNote: 'Morning & Night',
    medicines: [
      {
        id: 'med_amlodipine',
        name: 'Amlodipine',
        dosage: '5mg',
        doses: [
          {
            slot: 'morning',
            instruction: '1 tab · Before breakfast',
            takenToday: false,
          },
        ],
      },
      {
        id: 'med_metformin',
        name: 'Metformin',
        dosage: '500mg',
        doses: [
          {
            slot: 'morning',
            instruction: '1 tab · After breakfast',
            takenToday: true,
            takenAtLabel: '08:15 AM',
          },
          {
            slot: 'night',
            instruction: '1 tab · After dinner',
            takenToday: false,
          },
        ],
      },
      {
        id: 'med_atorvastatin',
        name: 'Atorvastatin',
        dosage: '10mg',
        doses: [
          {
            slot: 'night',
            instruction: '1 tab · At bedtime',
            takenToday: false,
          },
        ],
      },
    ],
  },
  {
    id: 'rx_default_2',
    title: 'Seasonal Viral & Fever Care',
    doctorName: 'Dr. Ananya Reddy',
    specialty: 'General Physician',
    issuedDateLabel: '13 Dec 2026',
    scheduleNote: 'Morning, Afternoon & Night',
    medicines: [
      {
        id: 'med_paracetamol',
        name: 'Paracetamol',
        dosage: '650mg',
        doses: [
          {
            slot: 'morning',
            instruction: '1 tab · After breakfast',
            takenToday: false,
          },
          {
            slot: 'afternoon',
            instruction: '1 tab · After lunch',
            takenToday: false,
          },
          {
            slot: 'night',
            instruction: '1 tab · After dinner',
            takenToday: false,
          },
        ],
      },
      {
        id: 'med_vitc',
        name: 'Vitamin C + Zinc',
        dosage: '500mg',
        doses: [
          {
            slot: 'afternoon',
            instruction: '1 tablet · After lunch',
            takenToday: false,
          },
        ],
      },
    ],
  },
  {
    id: 'rx_default_3',
    title: 'Bone & Vitamin D Support',
    doctorName: 'Dr. Karthik Deshmukh',
    specialty: 'Orthopedic Specialist',
    issuedDateLabel: '05 Dec 2026',
    scheduleNote: 'Morning & Night',
    medicines: [
      {
        id: 'med_vitd3',
        name: 'Vitamin D3',
        dosage: '60,000 IU',
        doses: [
          {
            slot: 'morning',
            instruction: '1 softgel · After breakfast',
            takenToday: false,
          },
        ],
      },
      {
        id: 'med_calcium',
        name: 'Calcium Citrate',
        dosage: '500mg',
        doses: [
          {
            slot: 'night',
            instruction: '1 tab · After dinner',
            takenToday: false,
          },
        ],
      },
    ],
  },
];

function normalizePrescription(rx: SavedPrescription): SavedPrescription {
  if (Array.isArray(rx.medicines) && rx.medicines.length > 0) {
    return rx;
  }
  return {
    ...rx,
    issuedDateLabel: rx.issuedDateLabel ?? 'Today',
    medicines: [
      {
        id: createId('med'),
        name: rx.title,
        dosage: '1 dose',
        doses: [
          {
            slot: 'morning',
            instruction: rx.scheduleNote || 'After breakfast',
            takenToday: false,
          },
        ],
      },
    ],
  };
}

export function getPrescriptions(): SavedPrescription[] {
  const seeded = storage.getBoolean(Keys.prescriptionsSeeded) ?? false;
  if (!seeded) {
    storage.set(Keys.prescriptionsSeeded, true);
    writeJson(Keys.prescriptions, DEFAULT_PRESCRIPTIONS);
    return DEFAULT_PRESCRIPTIONS;
  }
  return readJson<SavedPrescription[]>(Keys.prescriptions, []).map(
    normalizePrescription,
  );
}

export function getPrescriptionById(id: string): SavedPrescription | undefined {
  return getPrescriptions().find(item => item.id === id);
}

export function addPrescription(
  input: AddPrescriptionInput,
): SavedPrescription[] {
  const current = getPrescriptions();
  const medicines =
    input.medicines && input.medicines.length > 0
      ? input.medicines
      : [
          {
            id: createId('med'),
            name: input.title,
            dosage: '1 dose',
            doses: [
              {
                slot: 'morning' as ReminderSlot,
                instruction: input.scheduleNote || 'After breakfast',
                takenToday: false,
              },
            ],
          },
        ];

  const next: SavedPrescription[] = [
    {
      id: createId('rx'),
      title: input.title,
      doctorName: input.doctorName,
      specialty: input.specialty,
      issuedDateLabel: input.issuedDateLabel ?? 'Today',
      scheduleNote: input.scheduleNote,
      medicines,
    },
    ...current,
  ];
  writeJson(Keys.prescriptions, next);
  notifyPrescriptionsListeners(next);
  return next;
}

export function removePrescription(id: string): SavedPrescription[] {
  const next = getPrescriptions().filter(item => item.id !== id);
  writeJson(Keys.prescriptions, next);
  notifyPrescriptionsListeners(next);
  return next;
}

export function resetPrescriptionsToDefault(): SavedPrescription[] {
  storage.set(Keys.prescriptionsSeeded, true);
  writeJson(Keys.prescriptions, DEFAULT_PRESCRIPTIONS);
  notifyPrescriptionsListeners(DEFAULT_PRESCRIPTIONS);
  return DEFAULT_PRESCRIPTIONS;
}

export function togglePrescriptionDose(
  prescriptionId: string,
  medicineId: string,
  slot: ReminderSlot,
): SavedPrescription[] {
  const nowLabel = new Date().toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });
  const next = getPrescriptions().map(rx => {
    if (rx.id !== prescriptionId) {
      return rx;
    }
    return {
      ...rx,
      medicines: rx.medicines.map(med => {
        if (med.id !== medicineId) {
          return med;
        }
        return {
          ...med,
          doses: med.doses.map(dose => {
            if (dose.slot !== slot) {
              return dose;
            }
            const nextTaken = !dose.takenToday;
            return {
              ...dose,
              takenToday: nextTaken,
              takenAtLabel: nextTaken ? nowLabel : undefined,
            };
          }),
        };
      }),
    };
  });
  writeJson(Keys.prescriptions, next);
  notifyPrescriptionsListeners(next);
  return next;
}

export function getPrescriptionAdherence(rx: SavedPrescription): {
  taken: number;
  total: number;
} {
  let taken = 0;
  let total = 0;
  for (const med of rx.medicines) {
    for (const dose of med.doses) {
      total += 1;
      if (dose.takenToday) {
        taken += 1;
      }
    }
  }
  return { taken, total };
}

export function getAllPrescriptionsAdherence(): {
  taken: number;
  total: number;
} {
  return getPrescriptions().reduce(
    (acc, rx) => {
      const counts = getPrescriptionAdherence(rx);
      return {
        taken: acc.taken + counts.taken,
        total: acc.total + counts.total,
      };
    },
    { taken: 0, total: 0 },
  );
}

/**
 * Merges `GET /prescriptions` payloads into MMKV storage while preserving any
 * locally recorded dose-taken timestamps (`takenToday` / `takenAtLabel`) and
 * user-added custom prescriptions.
 */
export function syncPrescriptionsFromServer(
  serverList: readonly Prescription[],
): SavedPrescription[] {
  const existing = getPrescriptions();
  const existingById = new Map(existing.map(rx => [rx.id, rx]));

  const syncedServer: SavedPrescription[] = serverList.map(serverRx => {
    const prevRx = existingById.get(serverRx.id);
    const prevMedsById = new Map(
      (prevRx?.medicines ?? []).map(med => [med.id, med]),
    );

    const medicines: PrescribedMedicine[] = serverRx.medicines.map(med => {
      const prevMed = prevMedsById.get(med.id);
      const prevDosesBySlot = new Map(
        (prevMed?.doses ?? []).map(dose => [dose.slot, dose]),
      );

      return {
        id: med.id,
        name: med.name,
        dosage: med.dose,
        days: med.days,
        doses: med.timing.map(slot => {
          const prevDose = prevDosesBySlot.get(slot);
          return {
            slot,
            instruction: prevDose?.instruction ?? med.dose,
            takenToday: prevDose?.takenToday ?? false,
            takenAtLabel: prevDose?.takenAtLabel,
          };
        }),
      };
    });

    const formattedDate = serverRx.issuedAt.slice(0, 10);
    return {
      id: serverRx.id,
      title: prevRx?.title ?? serverRx.clinicName.split(',')[0],
      doctorName: serverRx.doctorName,
      clinicName: serverRx.clinicName,
      specialty: prevRx?.specialty,
      issuedAt: serverRx.issuedAt,
      issuedDateLabel: prevRx?.issuedDateLabel ?? formattedDate,
      scheduleNote:
        prevRx?.scheduleNote ?? `${medicines.length} medicines prescribed`,
      medicines,
    };
  });

  const serverIds = new Set(serverList.map(rx => rx.id));
  const customOnly = existing.filter(rx => !serverIds.has(rx.id));
  const merged = [...customOnly, ...syncedServer];
  writeJson(Keys.prescriptions, merged);
  storage.set(Keys.prescriptionsSeeded, true);
  notifyPrescriptionsListeners(merged);
  return merged;
}
