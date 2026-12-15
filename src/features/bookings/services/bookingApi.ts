import {
  clearServerReservedSlots,
  DOCTOR_SLOT_BLUEPRINTS,
  mockRequest,
} from '../../../shared/services/mockBackend';
import {
  shouldSimulateBookingFailure,
  simulateNetworkDelay,
} from '../../../shared/services/mockNetworkConfig';
import {
  addOptimisticBooking,
  type BookingCategory,
  type CareBooking,
  getBookings,
  isSlotBooked,
  updateBookingStatus,
} from '../../../shared/storage/careData';
import {
  MockHttpError,
  type ServerBooking,
  type Slot,
} from '../../../shared/types/api';
import type { AppLanguage } from '../../../shared/types/navigation';

export interface BookingDateOption {
  iso: string;
  dayShort: string;
  dateNum: string;
  fullLabel: string;
  offsetDays: number;
  hasAvailability: boolean;
}

export interface SlotOption {
  id: string;
  serverSlotId: string;
  label: string;
  period: 'morning' | 'afternoon' | 'evening';
  available: boolean;
}

export interface OptimisticConfirmPayload {
  doctorId?: string;
  slotId?: string;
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

const EMPTY_DAY_OFFSET = 3;

function getPeriodFromLabel(
  label: string,
): 'morning' | 'afternoon' | 'evening' {
  if (label.endsWith('AM')) {
    return 'morning';
  }
  const hour = Number(label.split(':')[0] ?? 0);
  if (hour === 12 || hour < 5) {
    return 'afternoon';
  }
  return 'evening';
}

function toISODate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function isDateAvailableForTarget(
  doctorId: string | undefined,
  offsetDays: number,
): boolean {
  if (doctorId && DOCTOR_SLOT_BLUEPRINTS[doctorId]) {
    return !DOCTOR_SLOT_BLUEPRINTS[doctorId].offDays.includes(offsetDays);
  }
  return offsetDays !== EMPTY_DAY_OFFSET;
}

/**
 * Generates the next `count` bookable days with localized labels + per-doctor availability flags.
 */
export function getUpcomingBookingDates(
  language: AppLanguage,
  count = 7,
  baseDate = new Date(),
  doctorId?: string,
): BookingDateOption[] {
  const weekdays = language === 'hi' ? WEEKDAYS_HI : WEEKDAYS_EN;
  const months = language === 'hi' ? MONTHS_HI : MONTHS_EN;
  const result: BookingDateOption[] = [];

  for (let i = 0; i < count; i += 1) {
    const next = new Date(
      baseDate.getFullYear(),
      baseDate.getMonth(),
      baseDate.getDate() + i,
    );
    const dayShort =
      i === 0
        ? language === 'hi'
          ? 'आज'
          : 'Today'
        : i === 1
          ? language === 'hi'
            ? 'कल'
            : 'Tomorrow'
          : weekdays[next.getDay()];

    const dateNum = `${next.getDate()} ${months[next.getMonth()]}`;
    result.push({
      iso: toISODate(next),
      dayShort,
      dateNum,
      fullLabel: `${dayShort}, ${dateNum}`,
      offsetDays: i,
      hasAvailability: isDateAvailableForTarget(doctorId, i),
    });
  }

  return result;
}

/**
 * Fetches `GET /slots?doctorId=&date=YYYY-MM-DD` from the canonical mock backend.
 */
export async function fetchAvailableSlots(params: {
  doctorId?: string;
  serviceTitle: string;
  dateISO: string;
  offsetDays: number;
  forceError?: boolean;
}): Promise<SlotOption[]> {
  if (params.forceError) {
    await simulateNetworkDelay('slots');
    throw new Error('SLOT_FETCH_ERROR');
  }

  try {
    const query = `doctorId=${encodeURIComponent(params.doctorId ?? '')}&date=${encodeURIComponent(params.dateISO)}`;
    const response = await mockRequest<Slot[]>('GET', `/slots?${query}`);
    const prefix = params.doctorId ?? 'service';

    return response.data
      .map(slot => ({
        id: `${prefix}-${slot.startsAt}`,
        serverSlotId: slot.id,
        label: slot.startsAt,
        period: getPeriodFromLabel(slot.startsAt),
        available:
          slot.available &&
          !isSlotBooked(params.serviceTitle, params.dateISO, slot.startsAt),
      }))
      .filter(slot => slot.available);
  } catch (error) {
    if (error instanceof MockHttpError) {
      throw new Error(error.code);
    }
    throw error;
  }
}

export function resetTransientSlotErrors(): void {
  clearServerReservedSlots();
}

function buildServerSlotId(payload: {
  doctorId?: string;
  slotId?: string;
  dateISO?: string;
  slot: string;
}): string {
  if (payload.slotId) {
    return payload.slotId;
  }
  const doctorKey = payload.doctorId ?? 'service';
  const dateKey = payload.dateISO ?? toISODate(new Date());
  return `${doctorKey}_${dateKey}_${payload.slot}`;
}

/**
 * Inserts an optimistic booking immediately (`pending_sync`) and reconciles via
 * `POST /bookings { doctorId, slotId }` returning `201` confirmed or `409`/`500` `sync_failed`.
 */
export function submitBookingOptimistic(
  payload: OptimisticConfirmPayload,
  options?: { simulateServerFailure?: boolean },
): {
  optimisticBooking: CareBooking;
  reconcilePromise: Promise<CareBooking | undefined>;
} {
  const resolvedSlotId = buildServerSlotId(payload);
  const { booking } = addOptimisticBooking({
    ...payload,
    slotId: resolvedSlotId,
  });

  const reconcilePromise = (async (): Promise<CareBooking | undefined> => {
    try {
      if (options?.simulateServerFailure || shouldSimulateBookingFailure()) {
        await simulateNetworkDelay('sync');
        const failedList = updateBookingStatus(booking.id, {
          status: 'sync_failed',
          syncError: 'BOOKING_SYNC_FAILED',
        });
        return failedList.find(item => item.id === booking.id);
      }

      const response = await mockRequest<ServerBooking>('POST', '/bookings', {
        doctorId: payload.doctorId ?? 'service',
        slotId: resolvedSlotId,
      });

      const updatedList = updateBookingStatus(booking.id, {
        status: 'confirmed',
        serverRef: response.data.serverRef,
        syncError: undefined,
      });
      return updatedList.find(item => item.id === booking.id);
    } catch (error) {
      const code =
        error instanceof MockHttpError ? error.code : 'BOOKING_SYNC_FAILED';
      const failedList = updateBookingStatus(booking.id, {
        status: 'sync_failed',
        syncError: code,
      });
      return failedList.find(item => item.id === booking.id);
    }
  })();

  return {
    optimisticBooking: booking,
    reconcilePromise,
  };
}

/**
 * Retries `POST /bookings` reconciliation for an existing failed optimistic booking.
 */
export async function retryBookingSync(
  bookingId: string,
  options?: { simulateServerFailure?: boolean },
): Promise<CareBooking | undefined> {
  const existing = getBookings().find(item => item.id === bookingId);
  if (!existing) {
    return undefined;
  }

  updateBookingStatus(bookingId, {
    status: 'pending_sync',
    syncError: undefined,
  });

  try {
    if (options?.simulateServerFailure || shouldSimulateBookingFailure()) {
      await simulateNetworkDelay('sync');
      const failedList = updateBookingStatus(bookingId, {
        status: 'sync_failed',
        syncError: 'BOOKING_SYNC_FAILED',
      });
      return failedList.find(item => item.id === bookingId);
    }

    const response = await mockRequest<ServerBooking>('POST', '/bookings', {
      doctorId: existing.doctorId ?? 'service',
      slotId: buildServerSlotId(existing),
    });

    const confirmedList = updateBookingStatus(bookingId, {
      status: 'confirmed',
      serverRef: response.data.serverRef,
      syncError: undefined,
    });
    return confirmedList.find(item => item.id === bookingId);
  } catch (error) {
    const code =
      error instanceof MockHttpError ? error.code : 'BOOKING_SYNC_FAILED';
    const failedList = updateBookingStatus(bookingId, {
      status: 'sync_failed',
      syncError: code,
    });
    return failedList.find(item => item.id === bookingId);
  }
}
