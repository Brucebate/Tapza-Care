import {
  addOptimisticBooking,
  type BookingCategory,
  type CareBooking,
  isSlotBooked,
  updateBookingStatus,
} from '../../../shared/storage/careData';
import type { AppLanguage } from '../../../shared/types/navigation';

export interface BookingDateOption {
  iso: string;
  dayShort: string;
  dateNum: string;
  fullLabel: string;
  offsetDays: number;
}

export interface SlotOption {
  id: string;
  label: string;
  period: 'morning' | 'afternoon' | 'evening';
}

export interface OptimisticConfirmPayload {
  doctorId?: string;
  title: string;
  subtitle: string;
  category: BookingCategory;
  patientName: string;
  dateISO: string;
  dateLabel: string;
  slot: string;
  originalFee: number;
  finalFee: number;
  promoCodeApplied?: string;
}

const WEEKDAYS_EN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const;
const WEEKDAYS_HI = ['रवि', 'सोम', 'मंगल', 'बुध', 'गुरु', 'शुक्र', 'शनि'] as const;
const MONTHS_EN = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
] as const;
const MONTHS_HI = [
  'जन',
  'फ़र',
  'मार्च',
  'अप्रै',
  'मई',
  'जून',
  'जुला',
  'अग',
  'सितं',
  'अक्टू',
  'नवं',
  'दिसं',
] as const;

const SLOT_FETCH_LATENCY_MS = 320;
const RECONCILE_LATENCY_MS = 750;
const EMPTY_DAY_OFFSET = 3;
const TRANSIENT_ERROR_DAY_OFFSET = 5;

const MORNING_SLOTS = ['09:30 AM', '10:30 AM', '11:45 AM'] as const;
const AFTERNOON_SLOTS = ['02:15 PM', '03:45 PM'] as const;
const EVENING_SLOTS = ['05:30 PM', '07:00 PM'] as const;

const failedOnceKeys = new Set<string>();

function toDateISO(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getUpcomingBookingDates(
  lang: AppLanguage,
  count = 7,
  baseDate: Date = new Date(),
): BookingDateOption[] {
  const dates: BookingDateOption[] = [];

  for (let offset = 0; offset < count; offset += 1) {
    const d = new Date(baseDate);
    d.setDate(baseDate.getDate() + offset);

    const iso = toDateISO(d);
    const dayIndex = d.getDay();
    const dayOfMonth = String(d.getDate());
    const monthLabel =
      lang === 'hi' ? MONTHS_HI[d.getMonth()] : MONTHS_EN[d.getMonth()];
    const weekday =
      lang === 'hi' ? WEEKDAYS_HI[dayIndex] : WEEKDAYS_EN[dayIndex];

    let dayShort: string = weekday;
    if (offset === 0) {
      dayShort = lang === 'hi' ? 'आज' : 'Today';
    } else if (offset === 1) {
      dayShort = lang === 'hi' ? 'कल' : 'Tmrw';
    }

    const fullPrefix =
      offset === 0
        ? lang === 'hi'
          ? 'आज'
          : 'Today'
        : offset === 1
          ? lang === 'hi'
            ? 'कल'
            : 'Tomorrow'
          : weekday;

    dates.push({
      iso,
      dayShort,
      dateNum: dayOfMonth,
      fullLabel: `${fullPrefix}, ${dayOfMonth} ${monthLabel}`,
      offsetDays: offset,
    });
  }

  return dates;
}

function buildSlotsForDate(
  serviceTitle: string,
  dateISO: string,
  offsetDays: number,
): SlotOption[] {
  if (offsetDays === EMPTY_DAY_OFFSET) {
    return [];
  }

  const allSlots: SlotOption[] = [
    ...MORNING_SLOTS.map(label => ({
      id: `m-${label}`,
      label,
      period: 'morning' as const,
    })),
    ...AFTERNOON_SLOTS.map(label => ({
      id: `a-${label}`,
      label,
      period: 'afternoon' as const,
    })),
    ...EVENING_SLOTS.map(label => ({
      id: `e-${label}`,
      label,
      period: 'evening' as const,
    })),
  ];

  // Vary schedule slightly on later dates so each day feels live
  const subset =
    offsetDays % 2 === 1 ? allSlots.slice(1, 6) : allSlots;

  return subset.filter(
    slot => !isSlotBooked(serviceTitle, dateISO, slot.label),
  );
}

/**
 * Simulates fetching open appointment slots for a given service/doctor and date.
 * Day +3 returns an empty schedule; day +5 simulates a recoverable network error
 * on first load so all loading, empty, and error states are directly reachable.
 */
export async function fetchAvailableSlots(params: {
  serviceTitle: string;
  dateISO: string;
  offsetDays: number;
  forceError?: boolean;
}): Promise<SlotOption[]> {
  await new Promise<void>(resolve => setTimeout(resolve, SLOT_FETCH_LATENCY_MS));

  const requestKey = `${params.serviceTitle}::${params.dateISO}`;
  if (params.forceError) {
    throw new Error('SLOT_FETCH_ERROR');
  }

  if (
    params.offsetDays === TRANSIENT_ERROR_DAY_OFFSET &&
    !failedOnceKeys.has(requestKey)
  ) {
    failedOnceKeys.add(requestKey);
    throw new Error('SLOT_FETCH_ERROR');
  }

  return buildSlotsForDate(
    params.serviceTitle,
    params.dateISO,
    params.offsetDays,
  );
}

export function resetTransientSlotErrors(): void {
  failedOnceKeys.clear();
}

function generateServerRef(): string {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `TC-${num}`;
}

/**
 * Inserts an optimistic booking immediately (`pending_sync`) and returns a
 * background reconciliation promise resolving to `'confirmed'` or `'sync_failed'`.
 */
export function submitBookingOptimistic(
  payload: OptimisticConfirmPayload,
  options?: { simulateServerFailure?: boolean },
): {
  optimisticBooking: CareBooking;
  reconcilePromise: Promise<CareBooking | undefined>;
} {
  const { booking } = addOptimisticBooking(payload);

  const reconcilePromise = new Promise<CareBooking | undefined>(resolve => {
    setTimeout(() => {
      if (options?.simulateServerFailure) {
        const updatedList = updateBookingStatus(booking.id, {
          status: 'sync_failed',
          syncError: 'BOOKING_SYNC_FAILED',
        });
        resolve(updatedList.find(item => item.id === booking.id));
        return;
      }

      const updatedList = updateBookingStatus(booking.id, {
        status: 'confirmed',
        serverRef: generateServerRef(),
        syncError: undefined,
      });
      resolve(updatedList.find(item => item.id === booking.id));
    }, RECONCILE_LATENCY_MS);
  });

  return {
    optimisticBooking: booking,
    reconcilePromise,
  };
}

/**
 * Retries mock server reconciliation for an existing failed optimistic booking.
 */
export async function retryBookingSync(
  bookingId: string,
  options?: { simulateServerFailure?: boolean },
): Promise<CareBooking | undefined> {
  updateBookingStatus(bookingId, {
    status: 'pending_sync',
    syncError: undefined,
  });

  await new Promise<void>(resolve => setTimeout(resolve, RECONCILE_LATENCY_MS));

  if (options?.simulateServerFailure) {
    const failedList = updateBookingStatus(bookingId, {
      status: 'sync_failed',
      syncError: 'BOOKING_SYNC_FAILED',
    });
    return failedList.find(item => item.id === bookingId);
  }

  const confirmedList = updateBookingStatus(bookingId, {
    status: 'confirmed',
    serverRef: generateServerRef(),
    syncError: undefined,
  });
  return confirmedList.find(item => item.id === bookingId);
}
