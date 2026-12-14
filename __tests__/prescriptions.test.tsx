/**
 * @format
 */

import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import '../src/shared/i18n';
import {
  PrescriptionDetailScreen,
  PrescriptionsScreen,
} from '../src/features/prescriptions';
import {
  getPrescriptionAdherence,
  getPrescriptionById,
  getPrescriptions,
  togglePrescriptionDose,
} from '../src/shared/storage/careData';
import { storage } from '../src/shared/storage/mmkv';

jest.mock('@react-navigation/native', () => {
  const actual = jest.requireActual('@react-navigation/native');
  return {
    ...actual,
    useIsFocused: jest.fn(() => true),
    useFocusEffect: jest.fn(),
  };
});

describe('Prescriptions and Morning / Afternoon / Night schedule', () => {
  beforeEach(() => {
    storage.clearAll();
  });

  test('PrescriptionsScreen lists seeded prescriptions and navigates to PrescriptionDetail on tap', async () => {
    const parentNavigate = jest.fn();
    const navigation = {
      navigate: jest.fn(),
      getParent: jest.fn(() => ({ navigate: parentNavigate })),
    } as unknown as React.ComponentProps<
      typeof PrescriptionsScreen
    >['navigation'];

    let tree!: ReactTestRenderer.ReactTestRenderer;
    await ReactTestRenderer.act(async () => {
      tree = ReactTestRenderer.create(
        <PrescriptionsScreen
          navigation={navigation}
          route={{ key: 'Prescriptions', name: 'Prescriptions' }}
        />,
      );
    });

    expect(
      tree.root.findByProps({ testID: 'rx-summary-banner' }),
    ).toBeTruthy();

    const firstRx = getPrescriptions()[0];
    await ReactTestRenderer.act(async () => {
      tree.root
        .findByProps({ testID: `rx-card-${firstRx.id}` })
        .props.onPress();
    });

    expect(parentNavigate).toHaveBeenCalledWith('PrescriptionDetail', {
      prescriptionId: firstRx.id,
    });

    await ReactTestRenderer.act(async () => {
      tree.unmount();
    });
  });

  test('PrescriptionDetailScreen groups medicines by morning/afternoon/night and toggles doses as taken', async () => {
    const navigation = {
      goBack: jest.fn(),
    } as unknown as React.ComponentProps<
      typeof PrescriptionDetailScreen
    >['navigation'];

    let tree!: ReactTestRenderer.ReactTestRenderer;
    await ReactTestRenderer.act(async () => {
      tree = ReactTestRenderer.create(
        <PrescriptionDetailScreen
          navigation={navigation}
          route={{
            key: 'PrescriptionDetail',
            name: 'PrescriptionDetail',
            params: { prescriptionId: 'rx_default_2' },
          }}
        />,
      );
    });

    expect(
      tree.root.findByProps({ testID: 'rx-slot-section-morning' }),
    ).toBeTruthy();
    expect(
      tree.root.findByProps({ testID: 'rx-slot-section-afternoon' }),
    ).toBeTruthy();
    expect(
      tree.root.findByProps({ testID: 'rx-slot-section-night' }),
    ).toBeTruthy();

    const initial = getPrescriptionById('rx_default_2')!;
    const beforeAdherence = getPrescriptionAdherence(initial);
    expect(beforeAdherence.taken).toBe(0);

    await ReactTestRenderer.act(async () => {
      tree.root
        .findByProps({
          testID: 'dose-toggle-rx_default_2-med_paracetamol-afternoon',
        })
        .props.onPress();
    });

    const after = getPrescriptionById('rx_default_2')!;
    const afterAdherence = getPrescriptionAdherence(after);
    expect(afterAdherence.taken).toBe(1);

    const toggledDose = after.medicines
      .find(m => m.id === 'med_paracetamol')
      ?.doses.find(d => d.slot === 'afternoon');
    expect(toggledDose?.takenToday).toBe(true);
    expect(toggledDose?.takenAtLabel).toBeTruthy();

    // Toggling via storage helper reverts cleanly
    togglePrescriptionDose('rx_default_2', 'med_paracetamol', 'afternoon');
    expect(getPrescriptionAdherence(getPrescriptionById('rx_default_2')!).taken).toBe(
      0,
    );

    await ReactTestRenderer.act(async () => {
      tree.unmount();
    });
  });
});
