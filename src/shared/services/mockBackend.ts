import { storage } from '../storage/mmkv';
import {
  type CreateBookingPayload,
  type Doctor,
  type LayoutConfig,
  MockHttpError,
  type ServerBooking,
  type Slot,
} from '../types/api';
import {
  FESTIVAL_LAYOUT_CONFIG,
  MOCK_DOCTORS,
  MOCK_PRESCRIPTIONS,
  NORMAL_LAYOUT_CONFIG,
} from './mockData';
import {
  getMockNetworkConfig,
  shouldSimulateBookingFailure,
  shouldSimulateFailure,
  simulateNetworkDelay,
} from './mockNetworkConfig';

const SERVER_RESERVED_SLOTS_KEY = 'tapza.serverReservedSlots';

interface DoctorSlotBlueprint {
  offDays: readonly number[];
  windows: readonly { startsAt: string; endsAt: string }[];
  altWindows?: readonly { startsAt: string; endsAt: string }[];
}

const DEFAULT_WINDOWS = [
  { startsAt: '09:30 AM', endsAt: '10:00 AM' },
  { startsAt: '10:30 AM', endsAt: '11:00 AM' },
  { startsAt: '11:45 AM', endsAt: '12:15 PM' },
  { startsAt: '02:15 PM', endsAt: '02:45 PM' },
  { startsAt: '03:45 PM', endsAt: '04:15 PM' },
  { startsAt: '05:30 PM', endsAt: '06:00 PM' },
] as const;

export const DOCTOR_SLOT_BLUEPRINTS: Record<string, DoctorSlotBlueprint> = {
  ananya: {
    offDays: [3],
    windows: [
      { startsAt: '09:30 AM', endsAt: '10:00 AM' },
      { startsAt: '10:30 AM', endsAt: '11:00 AM' },
      { startsAt: '11:45 AM', endsAt: '12:15 PM' },
      { startsAt: '02:15 PM', endsAt: '02:45 PM' },
    ],
    altWindows: [
      { startsAt: '10:00 AM', endsAt: '10:30 AM' },
      { startsAt: '11:30 AM', endsAt: '12:00 PM' },
      { startsAt: '03:00 PM', endsAt: '03:30 PM' },
    ],
  },
  rahul: {
    offDays: [2],
    windows: [
      { startsAt: '04:00 PM', endsAt: '04:30 PM' },
      { startsAt: '05:15 PM', endsAt: '05:45 PM' },
      { startsAt: '06:30 PM', endsAt: '07:00 PM' },
      { startsAt: '07:30 PM', endsAt: '08:00 PM' },
    ],
    altWindows: [
      { startsAt: '03:30 PM', endsAt: '04:00 PM' },
      { startsAt: '05:00 PM', endsAt: '05:30 PM' },
      { startsAt: '06:45 PM', endsAt: '07:15 PM' },
    ],
  },
  meera: {
    offDays: [4],
    windows: [
      { startsAt: '11:15 AM', endsAt: '11:45 AM' },
      { startsAt: '12:30 PM', endsAt: '01:00 PM' },
      { startsAt: '04:30 PM', endsAt: '05:00 PM' },
      { startsAt: '06:00 PM', endsAt: '06:30 PM' },
    ],
    altWindows: [
      { startsAt: '10:45 AM', endsAt: '11:15 AM' },
      { startsAt: '12:00 PM', endsAt: '12:30 PM' },
      { startsAt: '05:00 PM', endsAt: '05:30 PM' },
    ],
  },
  vikram: {
    offDays: [3],
    windows: [
      { startsAt: '05:30 PM', endsAt: '06:00 PM' },
      { startsAt: '06:30 PM', endsAt: '07:00 PM' },
      { startsAt: '07:15 PM', endsAt: '07:45 PM' },
      { startsAt: '08:00 PM', endsAt: '08:30 PM' },
    ],
    altWindows: [
      { startsAt: '05:00 PM', endsAt: '05:30 PM' },
      { startsAt: '06:15 PM', endsAt: '06:45 PM' },
      { startsAt: '07:30 PM', endsAt: '08:00 PM' },
    ],
  },
  priya: {
    offDays: [1],
    windows: [
      { startsAt: '12:00 PM', endsAt: '12:30 PM' },
      { startsAt: '01:30 PM', endsAt: '02:00 PM' },
      { startsAt: '03:30 PM', endsAt: '04:00 PM' },
      { startsAt: '05:00 PM', endsAt: '05:30 PM' },
    ],
    altWindows: [
      { startsAt: '11:30 AM', endsAt: '12:00 PM' },
      { startsAt: '02:00 PM', endsAt: '02:30 PM' },
      { startsAt: '04:15 PM', endsAt: '04:45 PM' },
    ],
  },
  karthik: {
    offDays: [2],
    windows: [
      { startsAt: '06:15 PM', endsAt: '06:45 PM' },
      { startsAt: '07:00 PM', endsAt: '07:30 PM' },
      { startsAt: '07:45 PM', endsAt: '08:15 PM' },
      { startsAt: '08:30 PM', endsAt: '09:00 PM' },
    ],
    altWindows: [
      { startsAt: '05:45 PM', endsAt: '06:15 PM' },
      { startsAt: '06:45 PM', endsAt: '07:15 PM' },
      { startsAt: '08:00 PM', endsAt: '08:30 PM' },
    ],
  },
  sunita: {
    offDays: [0, 4],
    windows: [
      { startsAt: '09:30 AM', endsAt: '10:00 AM' },
      { startsAt: '11:00 AM', endsAt: '11:30 AM' },
      { startsAt: '01:00 PM', endsAt: '01:30 PM' },
      { startsAt: '04:00 PM', endsAt: '04:30 PM' },
    ],
    altWindows: [
      { startsAt: '10:00 AM', endsAt: '10:30 AM' },
      { startsAt: '12:15 PM', endsAt: '12:45 PM' },
      { startsAt: '03:30 PM', endsAt: '04:00 PM' },
    ],
  },
  arvind: {
    offDays: [3],
    windows: [
      { startsAt: '03:00 PM', endsAt: '03:30 PM' },
      { startsAt: '04:15 PM', endsAt: '04:45 PM' },
      { startsAt: '05:45 PM', endsAt: '06:15 PM' },
      { startsAt: '07:00 PM', endsAt: '07:30 PM' },
    ],
    altWindows: [
      { startsAt: '02:30 PM', endsAt: '03:00 PM' },
      { startsAt: '04:00 PM', endsAt: '04:30 PM' },
      { startsAt: '06:00 PM', endsAt: '06:30 PM' },
    ],
  },
  sneha: {
    offDays: [0, 3],
    windows: [
      { startsAt: '10:00 AM', endsAt: '10:30 AM' },
      { startsAt: '11:30 AM', endsAt: '12:00 PM' },
      { startsAt: '02:45 PM', endsAt: '03:15 PM' },
      { startsAt: '04:30 PM', endsAt: '05:00 PM' },
    ],
    altWindows: [
      { startsAt: '10:30 AM', endsAt: '11:00 AM' },
      { startsAt: '12:30 PM', endsAt: '01:00 PM' },
      { startsAt: '03:30 PM', endsAt: '04:00 PM' },
    ],
  },
  kavita: {
    offDays: [0, 2],
    windows: [
      { startsAt: '11:30 AM', endsAt: '12:00 PM' },
      { startsAt: '01:00 PM', endsAt: '01:30 PM' },
      { startsAt: '04:45 PM', endsAt: '05:15 PM' },
      { startsAt: '06:15 PM', endsAt: '06:45 PM' },
    ],
    altWindows: [
      { startsAt: '11:00 AM', endsAt: '11:30 AM' },
      { startsAt: '02:15 PM', endsAt: '02:45 PM' },
      { startsAt: '05:30 PM', endsAt: '06:00 PM' },
    ],
  },
};

const transientSlotFailures = new Set<string>();
const TRANSIENT_ERROR_DAY_OFFSET = 5;
const EMPTY_DAY_OFFSET = 3;

function readReservedSlotKeys(): string[] {
  const raw = storage.getString(SERVER_RESERVED_SLOTS_KEY);
  if (!raw) {
    return [];
  }
  try {
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) ? (parsed as string[]) : [];
  } catch {
    return [];
  }
}

function writeReservedSlotKeys(keys: string[]): void {
  storage.set(SERVER_RESERVED_SLOTS_KEY, JSON.stringify(keys));
}

function slotReservationKey(doctorId: string, slotId: string): string {
  return `${doctorId}::${slotId}`;
}

export function isServerSlotTaken(doctorId: string, slotId: string): boolean {
  return readReservedSlotKeys().includes(slotReservationKey(doctorId, slotId));
}

export function releaseServerSlot(doctorId: string, slotId: string): void {
  const key = slotReservationKey(doctorId, slotId);
  const next = readReservedSlotKeys().filter(item => item !== key);
  writeReservedSlotKeys(next);
}

export function clearServerReservedSlots(): void {
  storage.remove(SERVER_RESERVED_SLOTS_KEY);
  transientSlotFailures.clear();
}

function computeOffsetDays(dateISO: string): number {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const parts = dateISO.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) {
    return 0;
  }
  const target = new Date(parts[0], parts[1] - 1, parts[2]);
  target.setHours(0, 0, 0, 0);
  return Math.round((target.getTime() - today.getTime()) / 86_400_000);
}

function parseQueryParams(query: string): Record<string, string> {
  const params: Record<string, string> = {};
  if (!query) {
    return params;
  }
  for (const pair of query.split('&')) {
    const [rawKey, rawVal = ''] = pair.split('=');
    if (rawKey) {
      params[decodeURIComponent(rawKey)] = decodeURIComponent(rawVal);
    }
  }
  return params;
}

/**
 * Canonical Mock Backend Router:
 * - `GET /config` -> `LayoutConfig`
 * - `GET /doctors` -> `Doctor[]`
 * - `GET /slots?doctorId=&date=YYYY-MM-DD` -> `Slot[]`
 * - `POST /bookings` `{ doctorId, slotId }` -> `ServerBooking` (201) or 409 if slot taken
 * - `GET /prescriptions` -> `Prescription[]`
 */
export async function mockRequest<T>(
  method: 'GET' | 'POST',
  url: string,
  body?: unknown,
): Promise<{ status: number; data: T }> {
  const [path, queryString = ''] = url.split('?');

  if (method === 'GET' && path === '/config') {
    await simulateNetworkDelay('config');
    if (shouldSimulateFailure()) {
      throw new MockHttpError(500, 'CONFIG_FETCH_FAILED', 'Unable to fetch /config');
    }
    const { festivalMode } = getMockNetworkConfig();
    const config: LayoutConfig = festivalMode
      ? FESTIVAL_LAYOUT_CONFIG
      : NORMAL_LAYOUT_CONFIG;
    return { status: 200, data: config as T };
  }

  if (method === 'GET' && path === '/doctors') {
    await simulateNetworkDelay('list');
    if (shouldSimulateFailure()) {
      throw new MockHttpError(500, 'DOCTORS_FETCH_FAILED', 'Unable to fetch /doctors');
    }
    const { emptyDoctors } = getMockNetworkConfig();
    const list: Doctor[] = emptyDoctors ? [] : MOCK_DOCTORS;
    return { status: 200, data: list as T };
  }

  if (method === 'GET' && path === '/slots') {
    await simulateNetworkDelay('slots');
    if (shouldSimulateFailure()) {
      throw new MockHttpError(500, 'SLOT_FETCH_ERROR', 'Unable to fetch /slots');
    }
    const params = parseQueryParams(queryString);
    const doctorId = params.doctorId ?? '';
    const dateISO = params.date ?? '';
    const offsetDays = computeOffsetDays(dateISO);

    const requestKey = `${doctorId || 'service'}::${dateISO}`;
    if (
      offsetDays === TRANSIENT_ERROR_DAY_OFFSET &&
      !transientSlotFailures.has(requestKey)
    ) {
      transientSlotFailures.add(requestKey);
      throw new MockHttpError(
        500,
        'SLOT_FETCH_ERROR',
        'Temporary error loading slots',
      );
    }

    const reserved = readReservedSlotKeys();
    const blueprint = doctorId ? DOCTOR_SLOT_BLUEPRINTS[doctorId] : undefined;

    if (blueprint) {
      if (blueprint.offDays.includes(offsetDays)) {
        return { status: 200, data: [] as T };
      }
      const windows =
        offsetDays % 2 === 1 && blueprint.altWindows
          ? blueprint.altWindows
          : blueprint.windows;

      const slots: Slot[] = windows.map(w => {
        const slotId = `${doctorId}_${dateISO}_${w.startsAt}`;
        return {
          id: slotId,
          doctorId,
          startsAt: w.startsAt,
          endsAt: w.endsAt,
          available: !reserved.includes(slotReservationKey(doctorId, slotId)),
        };
      });
      return { status: 200, data: slots as T };
    }

    if (offsetDays === EMPTY_DAY_OFFSET) {
      return { status: 200, data: [] as T };
    }

    const subset =
      offsetDays % 2 === 1 ? DEFAULT_WINDOWS.slice(1, 5) : DEFAULT_WINDOWS;
    const slots: Slot[] = subset.map(w => {
      const slotId = `${doctorId || 'service'}_${dateISO}_${w.startsAt}`;
      return {
        id: slotId,
        doctorId: doctorId || 'service',
        startsAt: w.startsAt,
        endsAt: w.endsAt,
        available: !reserved.includes(
          slotReservationKey(doctorId || 'service', slotId),
        ),
      };
    });
    return { status: 200, data: slots as T };
  }

  if (method === 'POST' && path === '/bookings') {
    await simulateNetworkDelay('sync');
    if (shouldSimulateBookingFailure()) {
      throw new MockHttpError(
        500,
        'BOOKING_SYNC_FAILED',
        'Mock network failure during booking',
      );
    }

    const payload = (body ?? {}) as Partial<CreateBookingPayload>;
    const doctorId = payload.doctorId?.trim() || 'service';
    const slotId = payload.slotId?.trim() || '';
    if (!slotId) {
      throw new MockHttpError(400, 'INVALID_SLOT', 'slotId is required');
    }

    const key = slotReservationKey(doctorId, slotId);
    const reserved = readReservedSlotKeys();
    if (reserved.includes(key)) {
      throw new MockHttpError(
        409,
        'SLOT_ALREADY_TAKEN',
        'This time slot was just booked. Please pick another slot.',
      );
    }

    writeReservedSlotKeys([...reserved, key]);
    const serverBooking: ServerBooking = {
      id: `srv_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      doctorId,
      slotId,
      status: 'confirmed',
      serverRef: `TC-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: new Date().toISOString(),
    };
    return { status: 201, data: serverBooking as T };
  }

  if (method === 'GET' && path === '/prescriptions') {
    await simulateNetworkDelay('list');
    if (shouldSimulateFailure()) {
      throw new MockHttpError(
        500,
        'PRESCRIPTIONS_FETCH_FAILED',
        'Unable to fetch /prescriptions',
      );
    }
    return { status: 200, data: MOCK_PRESCRIPTIONS as T };
  }

  throw new MockHttpError(404, 'NOT_FOUND', `Unknown mock route: ${method} ${url}`);
}
