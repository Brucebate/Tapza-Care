/**
 * @format
 */

import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import { BookingsScreen } from '../src/features/bookings';
import { DOCTORS, DoctorsScreen } from '../src/features/doctors';
import { HomeScreen } from '../src/features/home';
import {
  OnboardingScreen,
  OnboardingSetupContent,
  OnboardingWelcomeContent,
} from '../src/features/onboarding';
import { PrescriptionsScreen } from '../src/features/prescriptions';
import { ProfileScreen } from '../src/features/profile';
import i18n, { changeAppLanguage } from '../src/shared/i18n';
import {
  addBooking,
  addPrescription,
  calculateDiscountedFee,
  getBookings,
  getPrescriptions,
  getReminders,
  PROMO_CODE,
  toggleReminderTaken,
} from '../src/shared/storage/careData';
import {
  getPatientProfile,
  hasCompletedOnboarding,
  resetOnboarding,
  saveOnboardingProfile,
  storage,
} from '../src/shared/storage/mmkv';

jest.mock('@react-navigation/native', () => {
  const actual = jest.requireActual('@react-navigation/native');
  return {
    ...actual,
    useIsFocused: jest.fn(() => true),
    useFocusEffect: jest.fn(),
  };
});

function createMockNavigation() {
  return {
    navigate: jest.fn(),
    goBack: jest.fn(),
    reset: jest.fn(),
    dispatch: jest.fn(),
    setOptions: jest.fn(),
    addListener: jest.fn(() => jest.fn()),
    removeListener: jest.fn(),
    canGoBack: jest.fn(() => true),
    isFocused: jest.fn(() => true),
    getId: jest.fn(),
    getParent: jest.fn(() => ({
      reset: jest.fn(),
      navigate: jest.fn(),
    })),
    getState: jest.fn(),
    setParams: jest.fn(),
    replace: jest.fn(),
    push: jest.fn(),
    pop: jest.fn(),
    popTo: jest.fn(),
    popToTop: jest.fn(),
    preload: jest.fn(),
  } as never;
}

const mockRoute = {
  key: 'test-route',
  name: 'Onboarding',
} as never;

describe('Onboarding persistence, care flows, doctors, and i18n', () => {
  beforeEach(async () => {
    storage.clearAll();
    await changeAppLanguage('en');
  });

  test('saves and resets patient onboarding profile in MMKV', () => {
    expect(hasCompletedOnboarding()).toBe(false);

    const saved = saveOnboardingProfile({
      patientName: '  Asha Devi  ',
      language: 'hi',
    });

    expect(saved).toEqual({
      patientName: 'Asha Devi',
      language: 'hi',
      hasCompletedOnboarding: true,
    });
    expect(getPatientProfile()).toEqual(saved);

    resetOnboarding();
    expect(hasCompletedOnboarding()).toBe(false);
    expect(getPatientProfile().patientName).toBe('');
  });

  test('switches app language between English and Hindi', async () => {
    expect(i18n.language).toBe('en');
    await changeAppLanguage('hi');
    expect(i18n.language).toBe('hi');
    expect(i18n.t('tabs.prescriptions')).toBe('नुस्खे');

    await changeAppLanguage('en');
    expect(i18n.language).toBe('en');
    expect(i18n.t('tabs.prescriptions')).toBe('Prescriptions');
  });

  test('provides 10 doctors and manages bookings, promo discounts, reminders, and prescriptions', () => {
    expect(DOCTORS).toHaveLength(10);

    saveOnboardingProfile({ patientName: 'Rajesh Sharma', language: 'en' });

    expect(calculateDiscountedFee(500, 'labTests', true)).toBe(400);
    expect(calculateDiscountedFee(500, 'consult', true)).toBe(500);

    addBooking({
      title: 'Complete Blood Count (CBC)',
      subtitle: '28 parameters',
      category: 'labTests',
      patientName: 'Rajesh Sharma',
      slot: 'Today 10:30 AM',
      originalFee: 299,
      finalFee: 239,
      promoCodeApplied: PROMO_CODE,
    });
    expect(getBookings()).toHaveLength(1);
    expect(getBookings()[0].promoCodeApplied).toBe(PROMO_CODE);

    const reminders = getReminders();
    expect(reminders.length).toBeGreaterThan(0);
    const toggled = toggleReminderTaken(reminders[0].id);
    expect(toggled[0].takenToday).toBe(true);

    const initialRxCount = getPrescriptions().length;
    expect(initialRxCount).toBeGreaterThan(0);
    addPrescription({
      title: 'BP Checkup',
      doctorName: 'Dr. Ananya Reddy',
      scheduleNote: '1 tab after breakfast',
    });
    expect(getPrescriptions()).toHaveLength(initialRxCount + 1);
  });

  test('renders OnboardingScreen, step components, DoctorsScreen, and all 4 tab screens', async () => {
    jest.useFakeTimers();
    const navigation = createMockNavigation();
    const trees: ReactTestRenderer.ReactTestRenderer[] = [];

    await ReactTestRenderer.act(async () => {
      trees.push(
        ReactTestRenderer.create(
          <OnboardingScreen navigation={navigation} route={mockRoute} />,
        ),
        ReactTestRenderer.create(<OnboardingWelcomeContent />),
        ReactTestRenderer.create(
          <OnboardingSetupContent
            selectedLanguage="en"
            onSelectLanguage={jest.fn()}
            patientName="Asha Devi"
            onChangeName={jest.fn()}
            showError={false}
            onSubmit={jest.fn()}
          />,
        ),
      );
    });

    saveOnboardingProfile({ patientName: 'Rajesh Sharma', language: 'en' });

    await ReactTestRenderer.act(async () => {
      trees.push(
        ReactTestRenderer.create(
          <HomeScreen navigation={navigation} route={mockRoute} />,
        ),
        ReactTestRenderer.create(
          <DoctorsScreen navigation={navigation} route={mockRoute} />,
        ),
        ReactTestRenderer.create(
          <BookingsScreen navigation={navigation} route={mockRoute} />,
        ),
        ReactTestRenderer.create(<PrescriptionsScreen />),
        ReactTestRenderer.create(
          <ProfileScreen navigation={navigation} route={mockRoute} />,
        ),
      );
    });

    await ReactTestRenderer.act(async () => {
      jest.runOnlyPendingTimers();
    });

    await ReactTestRenderer.act(async () => {
      for (const tree of trees) {
        tree.unmount();
      }
    });
    jest.useRealTimers();
  });
});
