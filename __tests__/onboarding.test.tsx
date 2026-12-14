/**
 * @format
 */

import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import { BookingsScreen } from '../src/features/bookings';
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
  getPatientProfile,
  hasCompletedOnboarding,
  resetOnboarding,
  saveOnboardingProfile,
  storage,
} from '../src/shared/storage/mmkv';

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

describe('Onboarding persistence, i18n, and main tabs', () => {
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

  test('renders OnboardingScreen, step components, and all 4 tab screens', async () => {
    const navigation = createMockNavigation();

    await ReactTestRenderer.act(async () => {
      ReactTestRenderer.create(
        <OnboardingScreen navigation={navigation} route={mockRoute} />,
      );
    });

    await ReactTestRenderer.act(async () => {
      ReactTestRenderer.create(<OnboardingWelcomeContent />);
    });

    await ReactTestRenderer.act(async () => {
      ReactTestRenderer.create(
        <OnboardingSetupContent
          selectedLanguage="en"
          onSelectLanguage={jest.fn()}
          patientName="Asha Devi"
          onChangeName={jest.fn()}
          showError={false}
          onSubmit={jest.fn()}
        />,
      );
    });

    saveOnboardingProfile({ patientName: 'Rajesh Sharma', language: 'en' });

    await ReactTestRenderer.act(async () => {
      ReactTestRenderer.create(
        <HomeScreen navigation={navigation} route={mockRoute} />,
      );
      ReactTestRenderer.create(<BookingsScreen />);
      ReactTestRenderer.create(<PrescriptionsScreen />);
      ReactTestRenderer.create(
        <ProfileScreen navigation={navigation} route={mockRoute} />,
      );
    });
  });
});
