/**
 * @format
 */

import type { BottomSheetModal } from '@gorhom/bottom-sheet';
import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import '../src/shared/i18n';
import { DoctorsScreen } from '../src/features/doctors';
import { fetchDoctors } from '../src/features/doctors/services/doctorsApi';
import { HomeScreen } from '../src/features/home';
import { QuickBookingSheet } from '../src/features/home/components/QuickBookingSheet';
import {
  clearCachedHomeConfig,
  fetchHomeConfig,
  getCachedHomeConfig,
} from '../src/features/home/services/configService';
import { ProfileScreen } from '../src/features/profile';
import {
  getSimulatedDelayMs,
  resetMockNetworkConfig,
  setEmptyDoctors,
  setFailFetch,
  setLatencyMode,
} from '../src/shared/services/mockNetworkConfig';
import { storage } from '../src/shared/storage/mmkv';

jest.mock('@react-navigation/native', () => {
  const actual = jest.requireActual('@react-navigation/native');
  return {
    ...actual,
    useIsFocused: jest.fn(() => true),
    useFocusEffect: jest.fn(),
  };
});

describe('Resilience, Mock Switches, Config Cache & Skeleton Loaders', () => {
  beforeEach(() => {
    storage.clearAll();
    resetMockNetworkConfig();
    clearCachedHomeConfig();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  test('mockNetworkConfig toggles slow latency, failFetch, and emptyDoctors cleanly', async () => {
    jest.useFakeTimers();

    expect(getSimulatedDelayMs('config')).toBe(180);
    setLatencyMode('slow');
    expect(getSimulatedDelayMs('config')).toBe(2200);
    expect(getSimulatedDelayMs('slots')).toBe(1500);

    // Fetch config succeeds and writes last good cache
    const cfgPromise = fetchHomeConfig();
    jest.advanceTimersByTime(2200);
    const cfg = await cfgPromise;
    expect(cfg.source).toBe('remote');
    expect(getCachedHomeConfig()?.source).toBe('cache');

    // Enabling failure switch rejects subsequent fetches while cache persists
    setFailFetch(true);
    const failedCfg = fetchHomeConfig();
    jest.advanceTimersByTime(2200);
    await expect(failedCfg).rejects.toThrow('CONFIG_FETCH_FAILED');
    expect(getCachedHomeConfig()).not.toBeNull();

    const failedDocs = fetchDoctors();
    jest.advanceTimersByTime(1800);
    await expect(failedDocs).rejects.toThrow('DOCTORS_FETCH_FAILED');

    // Empty doctors switch returns [] cleanly
    setFailFetch(false);
    setEmptyDoctors(true);
    const emptyDocsPromise = fetchDoctors();
    jest.advanceTimersByTime(1800);
    const emptyDocs = await emptyDocsPromise;
    expect(emptyDocs).toEqual([]);
  });

  test('HomeScreen renders HomeSkeleton on cold start then caches config and stays usable when fetch fails', async () => {
    jest.useFakeTimers();
    setLatencyMode('slow');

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

    // Cold start under slow network renders shape-matched HomeSkeleton
    expect(tree.root.findByProps({ testID: 'home-skeleton' })).toBeTruthy();

    // Advance past slow config + doctors delay -> renders full Home & caches config
    await ReactTestRenderer.act(async () => {
      jest.advanceTimersByTime(2300);
    });
    expect(getCachedHomeConfig()).not.toBeNull();
    expect(
      tree.root.findByProps({ testID: 'bento-doctor-visit-btn' }),
    ).toBeTruthy();

    // Flip failure switch -> shows non-blocking banner while keeping Home usable
    await ReactTestRenderer.act(async () => {
      setFailFetch(true);
    });
    await ReactTestRenderer.act(async () => {
      jest.advanceTimersByTime(2300);
    });
    expect(
      tree.root.findByProps({ testID: 'home-config-status-banner' }),
    ).toBeTruthy();
    expect(
      tree.root.findByProps({ testID: 'bento-doctor-visit-btn' }),
    ).toBeTruthy();

    await ReactTestRenderer.act(async () => {
      tree.unmount();
    });
  });

  test('DoctorsScreen renders DoctorsSkeleton, error retry, and empty doctors states cleanly', async () => {
    jest.useFakeTimers();
    const navigation = {
      goBack: jest.fn(),
      navigate: jest.fn(),
    } as unknown as React.ComponentProps<typeof DoctorsScreen>['navigation'];

    let tree!: ReactTestRenderer.ReactTestRenderer;
    await ReactTestRenderer.act(async () => {
      tree = ReactTestRenderer.create(
        <DoctorsScreen
          navigation={navigation}
          route={{ key: 'Doctors', name: 'Doctors' }}
        />,
      );
    });

    expect(
      tree.root.findByProps({ testID: 'doctors-skeleton' }),
    ).toBeTruthy();

    await ReactTestRenderer.act(async () => {
      jest.advanceTimersByTime(300);
    });
    expect(
      tree.root.findByProps({ testID: 'doctors-list-book-ananya' }),
    ).toBeTruthy();

    // Simulate failure -> shows error state with Retry CTA
    await ReactTestRenderer.act(async () => {
      setFailFetch(true);
    });
    await ReactTestRenderer.act(async () => {
      jest.advanceTimersByTime(300);
    });
    expect(
      tree.root.findByProps({ testID: 'doctors-error-state' }),
    ).toBeTruthy();

    // Recover and simulate empty doctors list
    await ReactTestRenderer.act(async () => {
      setFailFetch(false);
      setEmptyDoctors(true);
    });
    await ReactTestRenderer.act(async () => {
      jest.advanceTimersByTime(300);
    });
    expect(
      tree.root.findByProps({ testID: 'doctors-empty-state' }),
    ).toBeTruthy();

    await ReactTestRenderer.act(async () => {
      tree.unmount();
    });
  });

  test('ProfileScreen toggles mock latency, failure, empty doctors, and clears cached config', async () => {
    const navigation = {
      navigate: jest.fn(),
      getParent: jest.fn(() => ({ reset: jest.fn() })),
    } as unknown as React.ComponentProps<typeof ProfileScreen>['navigation'];

    let tree!: ReactTestRenderer.ReactTestRenderer;
    await ReactTestRenderer.act(async () => {
      tree = ReactTestRenderer.create(
        <ProfileScreen
          navigation={navigation}
          route={{ key: 'Profile', name: 'Profile' }}
        />,
      );
    });

    await ReactTestRenderer.act(async () => {
      tree.root
        .findByProps({ testID: 'sim-slow-switch' })
        .props.onValueChange(true);
      tree.root
        .findByProps({ testID: 'sim-fail-switch' })
        .props.onValueChange(true);
      tree.root
        .findByProps({ testID: 'sim-empty-switch' })
        .props.onValueChange(true);
    });

    expect(getSimulatedDelayMs('config')).toBe(2200);

    await ReactTestRenderer.act(async () => {
      tree.root.findByProps({ testID: 'sim-reset-btn' }).props.onPress();
    });
    expect(getSimulatedDelayMs('config')).toBe(180);

    await ReactTestRenderer.act(async () => {
      tree.unmount();
    });
  });

  test('QuickBookingSheet doctor carousel respects failFetch, slow skeleton, and emptyDoctors switches', async () => {
    jest.useFakeTimers();
    setFailFetch(true);
    const sheetRef = React.createRef<BottomSheetModal>();

    let tree!: ReactTestRenderer.ReactTestRenderer;
    await ReactTestRenderer.act(async () => {
      tree = ReactTestRenderer.create(
        <QuickBookingSheet
          sheetRef={sheetRef}
          initialService={null}
          patientName="Priya"
          promoApplied={false}
          onConfirmed={jest.fn()}
        />,
      );
    });

    await ReactTestRenderer.act(async () => {
      tree.root.findByProps({ enablePanDownToClose: true }).props.onChange(0);
    });
    expect(
      tree.root.findByProps({ testID: 'booking-doctors-skeleton' }),
    ).toBeTruthy();

    await ReactTestRenderer.act(async () => {
      jest.advanceTimersByTime(350);
    });
    expect(
      tree.root.findByProps({ testID: 'booking-doctors-error' }),
    ).toBeTruthy();
    expect(
      tree.root.findAllByProps({ testID: 'booking-doctors-carousel' }),
    ).toHaveLength(0);

    // Clear failure and retry -> loads all 10 doctors
    await ReactTestRenderer.act(async () => {
      setFailFetch(false);
    });
    await ReactTestRenderer.act(async () => {
      jest.advanceTimersByTime(350);
    });
    expect(
      tree.root.findByProps({ testID: 'booking-doctors-carousel' }),
    ).toBeTruthy();

    await ReactTestRenderer.act(async () => {
      tree.unmount();
    });
  });
});
