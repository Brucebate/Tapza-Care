/**
 * @format
 */

import React from 'react';
import { BackHandler } from 'react-native';
import ReactTestRenderer from 'react-test-renderer';
import '../src/shared/i18n';
import { BookingsScreen } from '../src/features/bookings';
import { getUpcomingBookingDates } from '../src/features/bookings/services/bookingApi';
import { HomeScreen } from '../src/features/home';
import { clearCachedHomeConfig } from '../src/features/home/services/configService';
import { PrescriptionsScreen } from '../src/features/prescriptions';
import { fetchPrescriptions } from '../src/features/prescriptions/services/prescriptionsApi';
import { ProfileScreen } from '../src/features/profile';
import {
  clearServerReservedSlots,
  mockRequest,
  releaseServerSlot,
} from '../src/shared/services/mockBackend';
import {
  resetMockNetworkConfig,
  setEmptyDoctors,
  setFestivalMode,
} from '../src/shared/services/mockNetworkConfig';
import {
  getPrescriptions,
  togglePrescriptionDose,
} from '../src/shared/storage/careData';
import { storage } from '../src/shared/storage/mmkv';
import { Palette, ThemeProvider } from '../src/theme';
import {
  type Doctor,
  type LayoutConfig,
  type Prescription,
  type ServerBooking,
  type Slot,
} from '../src/shared/types/api';

jest.mock('@react-navigation/native', () => {
  const actual = jest.requireActual('@react-navigation/native');
  return {
    ...actual,
    useIsFocused: jest.fn(() => true),
    useFocusEffect: jest.fn(),
  };
});

describe('Canonical Mock Backend & Server-Driven LayoutConfig', () => {
  beforeEach(() => {
    storage.clearAll();
    resetMockNetworkConfig();
    clearCachedHomeConfig();
    clearServerReservedSlots();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  test('GET /config returns canonical LayoutConfig (normal & festival) and unknown sections are skipped', async () => {
    jest.useFakeTimers();

    const normalPromise = mockRequest<LayoutConfig>('GET', '/config');
    jest.advanceTimersByTime(200);
    const normalRes = await normalPromise;
    expect(normalRes.status).toBe(200);
    expect(normalRes.data.tabs).toHaveLength(4);
    expect(normalRes.data.theme.festival).toBeUndefined();
    expect(
      normalRes.data.sections.some(
        sec => sec.type === 'experimental_telemetry_widget',
      ),
    ).toBe(true);

    setFestivalMode(true);
    const festPromise = mockRequest<LayoutConfig>('GET', '/config');
    jest.advanceTimersByTime(200);
    const festRes = await festPromise;
    expect(festRes.status).toBe(200);
    expect(festRes.data.theme.festival?.name).toBe('Diwali Care Fest');
    expect(
      festRes.data.sections.some(sec => sec.type === 'festival_banner'),
    ).toBe(true);
  });

  test('HomeScreen renders Happy Diwali greeting, Diwali SVGs, and Festival theme under festival config', async () => {
    jest.useFakeTimers();
    setFestivalMode(true);

    const navigation = {
      navigate: jest.fn(),
      getParent: jest.fn(() => ({ navigate: jest.fn() })),
    } as unknown as React.ComponentProps<typeof HomeScreen>['navigation'];

    let tree!: ReactTestRenderer.ReactTestRenderer;
    await ReactTestRenderer.act(async () => {
      tree = ReactTestRenderer.create(
        <ThemeProvider>
          <HomeScreen
            navigation={navigation}
            route={{ key: 'Home', name: 'Home' }}
          />
        </ThemeProvider>,
      );
    });

    await ReactTestRenderer.act(async () => {
      jest.advanceTimersByTime(400);
    });

    expect(
      tree.root.findByProps({ testID: 'home-festival-banner' }),
    ).toBeTruthy();
    expect(tree.root.findByProps({ testID: 'home-diya-icon' })).toBeTruthy();
    expect(tree.root.findByProps({ testID: 'home-toran-svg' })).toBeTruthy();
    expect(tree.root.findByProps({ testID: 'home-rangoli-svg' })).toBeTruthy();
    expect(tree.root.findByProps({ testID: 'home-lantern-svg' })).toBeTruthy();

    const greetingNode = tree.root.findByProps({ testID: 'home-greeting-text' });
    const greetingText = Array.isArray(greetingNode.props.children)
      ? greetingNode.props.children[0]
      : '';
    expect(greetingText).toBe('Happy Diwali, ');

    const consultChip = tree.root.findByProps({
      testID: 'category-chip-consult',
    });
    const chipStyles = consultChip.props.style({ pressed: false });
    expect(JSON.stringify(chipStyles)).toContain(Palette.festivalPrimary);

    await ReactTestRenderer.act(async () => {
      tree.unmount();
    });
  });

  test('HomeScreen renders time-of-day greeting and omits Diwali SVGs when festival mode is off', async () => {
    jest.useFakeTimers();
    setFestivalMode(false);

    const navigation = {
      navigate: jest.fn(),
      getParent: jest.fn(() => ({ navigate: jest.fn() })),
    } as unknown as React.ComponentProps<typeof HomeScreen>['navigation'];

    let tree!: ReactTestRenderer.ReactTestRenderer;
    await ReactTestRenderer.act(async () => {
      tree = ReactTestRenderer.create(
        <ThemeProvider>
          <HomeScreen
            navigation={navigation}
            route={{ key: 'Home', name: 'Home' }}
          />
        </ThemeProvider>,
      );
    });

    await ReactTestRenderer.act(async () => {
      jest.advanceTimersByTime(400);
    });

    expect(tree.root.findAllByProps({ testID: 'home-diya-icon' })).toHaveLength(
      0,
    );
    expect(
      tree.root.findAllByProps({ testID: 'home-toran-svg' }),
    ).toHaveLength(0);
    const greetingNode = tree.root.findByProps({ testID: 'home-greeting-text' });
    const greetingText = Array.isArray(greetingNode.props.children)
      ? greetingNode.props.children[0]
      : '';
    expect(greetingText).not.toBe('Happy Diwali, ');

    await ReactTestRenderer.act(async () => {
      tree.unmount();
    });
  });

  test('GET /doctors, GET /slots, and POST /bookings enforce 201 and 409 slot-conflict semantics', async () => {
    jest.useFakeTimers();

    const doctorsPromise = mockRequest<Doctor[]>('GET', '/doctors');
    jest.advanceTimersByTime(250);
    const doctorsRes = await doctorsPromise;
    expect(doctorsRes.status).toBe(200);
    expect(doctorsRes.data).toHaveLength(10);
    expect(doctorsRes.data[0].feeInr).toBeGreaterThan(0);

    setEmptyDoctors(true);
    const emptyDoctorsPromise = mockRequest<Doctor[]>('GET', '/doctors');
    jest.advanceTimersByTime(250);
    const emptyRes = await emptyDoctorsPromise;
    expect(emptyRes.data).toEqual([]);
    setEmptyDoctors(false);

    const todayISO = getUpcomingBookingDates('en')[0].iso;
    const slotsPromise = mockRequest<Slot[]>(
      'GET',
      `/slots?doctorId=ananya&date=${todayISO}`,
    );
    jest.advanceTimersByTime(350);
    const slotsRes = await slotsPromise;
    expect(slotsRes.status).toBe(200);
    expect(slotsRes.data.length).toBeGreaterThan(0);
    const targetSlot = slotsRes.data[0];
    expect(targetSlot.available).toBe(true);

    const bookPromise = mockRequest<ServerBooking>('POST', '/bookings', {
      doctorId: 'ananya',
      slotId: targetSlot.id,
    });
    jest.advanceTimersByTime(800);
    const bookRes = await bookPromise;
    expect(bookRes.status).toBe(201);
    expect(bookRes.data.status).toBe('confirmed');

    const conflictPromise = mockRequest<ServerBooking>('POST', '/bookings', {
      doctorId: 'ananya',
      slotId: targetSlot.id,
    });
    jest.advanceTimersByTime(800);
    await expect(conflictPromise).rejects.toMatchObject({
      status: 409,
      code: 'SLOT_ALREADY_TAKEN',
    });

    const takenCheckPromise = mockRequest<Slot[]>(
      'GET',
      `/slots?doctorId=ananya&date=${todayISO}`,
    );
    jest.advanceTimersByTime(350);
    const takenCheckRes = await takenCheckPromise;
    expect(takenCheckRes.data[0].available).toBe(false);

    releaseServerSlot('ananya', targetSlot.id);
    const freedCheckPromise = mockRequest<Slot[]>(
      'GET',
      `/slots?doctorId=ananya&date=${todayISO}`,
    );
    jest.advanceTimersByTime(350);
    const freedCheckRes = await freedCheckPromise;
    expect(freedCheckRes.data[0].available).toBe(true);
  });

  test('GET /prescriptions returns canonical Prescription[] and preserves local dose adherence', async () => {
    jest.useFakeTimers();

    const rxPromise = mockRequest<Prescription[]>('GET', '/prescriptions');
    jest.advanceTimersByTime(250);
    const rxRes = await rxPromise;
    expect(rxRes.status).toBe(200);
    expect(rxRes.data.length).toBeGreaterThanOrEqual(3);
    expect(rxRes.data[0].clinicName).toBeTruthy();
    expect(rxRes.data[0].medicines[0].days).toBeGreaterThan(0);

    togglePrescriptionDose('rx_default_2', 'med_paracetamol', 'morning');
    const syncedPromise = fetchPrescriptions();
    jest.advanceTimersByTime(250);
    await syncedPromise;

    const rx2 = getPrescriptions().find(rx => rx.id === 'rx_default_2');
    const morningDose = rx2?.medicines
      .find(med => med.id === 'med_paracetamol')
      ?.doses.find(d => d.slot === 'morning');
    expect(morningDose?.takenToday).toBe(true);
  });

  test('Bookings, Prescriptions, and Profile screens apply Diwali festival theme and diya icons under festival mode', async () => {
    jest.useFakeTimers();
    setFestivalMode(true);

    const mockNav = {
      navigate: jest.fn(),
      getParent: jest.fn(() => ({ navigate: jest.fn(), reset: jest.fn() })),
    };

    let tree!: ReactTestRenderer.ReactTestRenderer;
    await ReactTestRenderer.act(async () => {
      tree = ReactTestRenderer.create(
        <ThemeProvider>
          <BookingsScreen
            navigation={
              mockNav as unknown as React.ComponentProps<
                typeof BookingsScreen
              >['navigation']
            }
            route={{ key: 'Bookings', name: 'Bookings' }}
          />
          <PrescriptionsScreen />
          <ProfileScreen
            navigation={
              mockNav as unknown as React.ComponentProps<
                typeof ProfileScreen
              >['navigation']
            }
            route={{ key: 'Profile', name: 'Profile' }}
          />
        </ThemeProvider>,
      );
    });

    await ReactTestRenderer.act(async () => {
      jest.advanceTimersByTime(400);
    });

    expect(
      tree.root.findByProps({ testID: 'bookings-diya-icon' }),
    ).toBeTruthy();
    expect(
      tree.root.findByProps({ testID: 'prescriptions-diya-icon' }),
    ).toBeTruthy();
    expect(tree.root.findByProps({ testID: 'profile-diya-icon' })).toBeTruthy();

    const bookingsView = tree.root.findByProps({ testID: 'bookings-screen' });
    expect(JSON.stringify(bookingsView.props.style)).toContain(
      Palette.festivalSurface,
    );

    const rxView = tree.root.findByProps({ testID: 'prescriptions-screen' });
    expect(JSON.stringify(rxView.props.style)).toContain(
      Palette.festivalSurface,
    );

    const profileView = tree.root.findByProps({ testID: 'profile-screen' });
    expect(JSON.stringify(profileView.props.style)).toContain(
      Palette.festivalSurface,
    );

    await ReactTestRenderer.act(async () => {
      tree.unmount();
    });
  });

  test('HomeScreen intercepts first back swipe with exit snackbar and exits app on second press within window', async () => {
    jest.useFakeTimers();
    let capturedBackHandler: (() => boolean) | undefined;
    const removeMock = jest.fn();
    const addListenerSpy = jest
      .spyOn(BackHandler, 'addEventListener')
      .mockImplementation((_eventName, handler) => {
        capturedBackHandler = handler as () => boolean;
        return { remove: removeMock };
      });
    const exitAppSpy = jest
      .spyOn(BackHandler, 'exitApp')
      .mockImplementation(() => {});

    const navigation = {
      navigate: jest.fn(),
      getParent: jest.fn(() => ({ navigate: jest.fn() })),
    } as unknown as React.ComponentProps<typeof HomeScreen>['navigation'];

    let tree!: ReactTestRenderer.ReactTestRenderer;
    await ReactTestRenderer.act(async () => {
      tree = ReactTestRenderer.create(
        <HomeScreen
          navigation={navigation}
          route={{ key: 'Home', name: 'Home' }}
        />,
      );
    });
    await ReactTestRenderer.act(async () => {
      jest.advanceTimersByTime(400);
    });

    expect(capturedBackHandler).toBeDefined();
    expect(
      tree.root.findAllByProps({ testID: 'home-exit-snackbar' }),
    ).toHaveLength(0);

    // First back swipe -> shows snackbar, does not exit
    let handled = false;
    await ReactTestRenderer.act(async () => {
      handled = capturedBackHandler ? capturedBackHandler() : false;
    });
    expect(handled).toBe(true);
    expect(
      tree.root.findByProps({ testID: 'home-exit-snackbar' }),
    ).toBeTruthy();
    expect(exitAppSpy).not.toHaveBeenCalled();

    // Wait past 2200ms window -> snackbar auto-hides cleanly
    await ReactTestRenderer.act(async () => {
      jest.advanceTimersByTime(2300);
    });
    expect(
      tree.root.findAllByProps({ testID: 'home-exit-snackbar' }),
    ).toHaveLength(0);

    // Trigger twice inside window -> second press exits app
    await ReactTestRenderer.act(async () => {
      capturedBackHandler?.();
    });
    expect(
      tree.root.findByProps({ testID: 'home-exit-snackbar' }),
    ).toBeTruthy();
    await ReactTestRenderer.act(async () => {
      capturedBackHandler?.();
    });
    expect(exitAppSpy).toHaveBeenCalledTimes(1);

    await ReactTestRenderer.act(async () => {
      tree.unmount();
    });
    expect(removeMock).toHaveBeenCalled();

    addListenerSpy.mockRestore();
    exitAppSpy.mockRestore();
  });
});
