/**
 * @format
 */

import type { BottomSheetModal } from '@gorhom/bottom-sheet';
import React from 'react';
import { Vibration } from 'react-native';
import ReactTestRenderer from 'react-test-renderer';
import '../src/shared/i18n';
import { BookingsScreen } from '../src/features/bookings';
import {
  fetchAvailableSlots,
  getUpcomingBookingDates,
  resetTransientSlotErrors,
  retryBookingSync,
  submitBookingOptimistic,
} from '../src/features/bookings/services/bookingApi';
import { DOCTORS } from '../src/features/doctors/data/doctors';
import { AvailableDoctorsSection } from '../src/features/home/components/AvailableDoctorsSection';
import { FamilyWellnessSection } from '../src/features/home/components/FamilyWellnessSection';
import { QuickBookingSheet } from '../src/features/home/components/QuickBookingSheet';
import { ProfileScreen } from '../src/features/profile';
import {
  resetMockNetworkConfig,
  shouldSimulateBookingFailure,
} from '../src/shared/services/mockNetworkConfig';
import {
  addPrescription,
  getBookings,
  getPrescriptions,
  removeBooking,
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

describe('Doctor Visit navigation & Booking flow', () => {
  beforeEach(() => {
    storage.clearAll();
    resetMockNetworkConfig();
    resetTransientSlotErrors();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  test('tapping Doctor Visit bento card invokes Doctors navigation handler', async () => {
    const onPressDoctorVisit = jest.fn();
    let tree!: ReactTestRenderer.ReactTestRenderer;

    await ReactTestRenderer.act(async () => {
      tree = ReactTestRenderer.create(
        <FamilyWellnessSection onPressDoctorVisit={onPressDoctorVisit} />,
      );
    });

    const doctorVisitBtn = tree.root.findByProps({
      testID: 'bento-doctor-visit-btn',
    });
    doctorVisitBtn.props.onPress();
    expect(onPressDoctorVisit).toHaveBeenCalledTimes(1);
  });

  test('fetchAvailableSlots handles populated, empty day, and recoverable error states', async () => {
    jest.useFakeTimers();
    const dates = getUpcomingBookingDates('en');

    const day0Promise = fetchAvailableSlots({
      serviceTitle: 'Dr. Ananya Reddy',
      dateISO: dates[0].iso,
      offsetDays: dates[0].offsetDays,
    });
    jest.advanceTimersByTime(400);
    const day0Slots = await day0Promise;
    expect(day0Slots.length).toBeGreaterThan(0);

    const emptyDayPromise = fetchAvailableSlots({
      serviceTitle: 'Dr. Ananya Reddy',
      dateISO: dates[3].iso,
      offsetDays: dates[3].offsetDays,
    });
    jest.advanceTimersByTime(400);
    const emptySlots = await emptyDayPromise;
    expect(emptySlots).toEqual([]);

    const errorPromise = fetchAvailableSlots({
      serviceTitle: 'Dr. Ananya Reddy',
      dateISO: dates[5].iso,
      offsetDays: dates[5].offsetDays,
    });
    jest.advanceTimersByTime(400);
    await expect(errorPromise).rejects.toThrow('SLOT_FETCH_ERROR');

    const retryPromise = fetchAvailableSlots({
      serviceTitle: 'Dr. Ananya Reddy',
      dateISO: dates[5].iso,
      offsetDays: dates[5].offsetDays,
    });
    jest.advanceTimersByTime(400);
    const retriedSlots = await retryPromise;
    expect(retriedSlots.length).toBeGreaterThan(0);
  });

  test('submitBookingOptimistic inserts pending_sync immediately then reconciles to confirmed or sync_failed + retry', async () => {
    jest.useFakeTimers();
    const dates = getUpcomingBookingDates('en');

    const { optimisticBooking, reconcilePromise } = submitBookingOptimistic({
      doctorId: 'ananya',
      title: 'Dr. Ananya Reddy',
      subtitle: 'General Physician',
      category: 'consult',
      patientName: 'Rajesh',
      dateISO: dates[0].iso,
      dateLabel: dates[0].fullLabel,
      slot: '09:30 AM',
      originalFee: 500,
      finalFee: 500,
    });

    expect(optimisticBooking.status).toBe('pending_sync');
    expect(getBookings()[0]?.status).toBe('pending_sync');

    jest.advanceTimersByTime(800);
    const reconciled = await reconcilePromise;
    expect(reconciled?.status).toBe('confirmed');
    expect(reconciled?.serverRef).toMatch(/^TC-\d{4}$/);

    const failedSubmission = submitBookingOptimistic(
      {
        doctorId: 'rahul',
        title: 'Dr. Rahul Sharma',
        subtitle: 'Cardiologist',
        category: 'consult',
        patientName: 'Rajesh',
        dateISO: dates[1].iso,
        dateLabel: dates[1].fullLabel,
        slot: '10:30 AM',
        originalFee: 900,
        finalFee: 900,
      },
      { simulateServerFailure: true },
    );
    jest.advanceTimersByTime(800);
    const failedRecord = await failedSubmission.reconcilePromise;
    expect(failedRecord?.status).toBe('sync_failed');

    const retryPromise = retryBookingSync(failedSubmission.optimisticBooking.id);
    expect(getBookings()[0]?.status).toBe('pending_sync');
    jest.advanceTimersByTime(800);
    const recovered = await retryPromise;
    expect(recovered?.status).toBe('confirmed');
  });

  test('QuickBookingSheet locks snap point height and renders date/slot states and optimistic Lottie success', async () => {
    jest.useFakeTimers();
    const sheetRef = React.createRef<BottomSheetModal>();
    const onConfirmed = jest.fn();

    let tree!: ReactTestRenderer.ReactTestRenderer;
    await ReactTestRenderer.act(async () => {
      tree = ReactTestRenderer.create(
        <QuickBookingSheet
          sheetRef={sheetRef}
          initialService={{
            doctorId: 'ananya',
            title: 'Dr. Ananya Reddy',
            subtitle: 'General Physician',
            category: 'consult',
            fee: 500,
          }}
          patientName="Priya"
          promoApplied={false}
          onConfirmed={onConfirmed}
        />,
      );
    });

    const sheetProps = tree.root.findByProps({
      enablePanDownToClose: true,
    }).props;
    expect(sheetProps.snapPoints).toEqual(['90%']);
    expect(sheetProps.enableOverDrag).toBe(false);

    // Open the bottom sheet -> triggers loading state
    await ReactTestRenderer.act(async () => {
      sheetProps.onChange(0);
    });
    expect(
      tree.root.findByProps({ testID: 'booking-slots-loading' }),
    ).toBeTruthy();

    await ReactTestRenderer.act(async () => {
      jest.advanceTimersByTime(350);
    });
    expect(
      tree.root.findByProps({ testID: 'booking-slots-grid' }),
    ).toBeTruthy();

    // Switch to empty day (+3)
    await ReactTestRenderer.act(async () => {
      tree.root.findByProps({ testID: 'booking-date-3' }).props.onPress();
    });
    await ReactTestRenderer.act(async () => {
      jest.advanceTimersByTime(350);
    });
    expect(
      tree.root.findByProps({ testID: 'booking-slots-empty' }),
    ).toBeTruthy();

    // Switch to error day (+5), verify Failed Lottie + Retry recovery
    await ReactTestRenderer.act(async () => {
      tree.root.findByProps({ testID: 'booking-date-5' }).props.onPress();
    });
    await ReactTestRenderer.act(async () => {
      jest.advanceTimersByTime(350);
    });
    expect(
      tree.root.findByProps({ testID: 'booking-slots-error' }),
    ).toBeTruthy();

    await ReactTestRenderer.act(async () => {
      tree.root.findByProps({ testID: 'booking-slots-retry-btn' }).props.onPress();
    });
    await ReactTestRenderer.act(async () => {
      jest.advanceTimersByTime(350);
    });
    expect(
      tree.root.findByProps({ testID: 'booking-slots-grid' }),
    ).toBeTruthy();

    const vibrateSpy = jest
      .spyOn(Vibration, 'vibrate')
      .mockImplementation(() => {});

    await ReactTestRenderer.act(async () => {
      tree.root.findByProps({ testID: 'confirm-booking-btn' }).props.onPress();
    });
    expect(
      tree.root.findByProps({ testID: 'booking-pending-view' }),
    ).toBeTruthy();
    expect(
      tree.root.findAllByProps({ testID: 'booking-success-view' }),
    ).toHaveLength(0);
    expect(
      tree.root.findByProps({ testID: 'booking-sync-pending' }),
    ).toBeTruthy();
    expect(vibrateSpy).not.toHaveBeenCalled();

    await ReactTestRenderer.act(async () => {
      jest.advanceTimersByTime(800);
    });
    expect(
      tree.root.findByProps({ testID: 'booking-success-view' }),
    ).toBeTruthy();
    expect(
      tree.root.findByProps({ testID: 'booking-sync-confirmed' }),
    ).toBeTruthy();
    expect(vibrateSpy).toHaveBeenCalled();
    vibrateSpy.mockRestore();

    await ReactTestRenderer.act(async () => {
      tree.unmount();
    });
  });

  test('AvailableDoctorsSection optimistically updates UI when a doctor is booked and resets on cancellation', async () => {
    jest.useFakeTimers();
    const dates = getUpcomingBookingDates('en');
    let tree!: ReactTestRenderer.ReactTestRenderer;

    await ReactTestRenderer.act(async () => {
      tree = ReactTestRenderer.create(
        <AvailableDoctorsSection
          searchQuery=""
          onPressSeeAll={jest.fn()}
          onPressBookDoctor={jest.fn()}
        />,
      );
    });

    expect(
      tree.root.findAllByProps({ testID: 'doctor-booked-badge-ananya' }),
    ).toHaveLength(0);

    // Optimistically book Dr. Ananya -> immediate pending badge on card
    let reconcilePromise!: Promise<unknown>;
    await ReactTestRenderer.act(async () => {
      ({ reconcilePromise } = submitBookingOptimistic({
        doctorId: 'ananya',
        title: 'Dr. Ananya Reddy',
        subtitle: 'General Physician',
        category: 'consult',
        patientName: 'Priya',
        dateISO: dates[0].iso,
        dateLabel: dates[0].fullLabel,
        slot: '09:30 AM',
        originalFee: 500,
        finalFee: 500,
      }));
    });

    expect(
      tree.root.findByProps({ testID: 'doctor-booked-badge-ananya' }),
    ).toBeTruthy();

    await ReactTestRenderer.act(async () => {
      jest.advanceTimersByTime(800);
      await reconcilePromise;
    });

    const bookBtn = tree.root.findByProps({
      testID: 'book-doctor-ananya',
    });
    const bookLabels = bookBtn
      .findAll(node => typeof node.props?.children === 'string')
      .map(node => node.props.children);
    expect(bookLabels).toContain('Booked');

    // Cancelling resets the doctor card back to Book immediately
    const activeId = getBookings()[0].id;
    await ReactTestRenderer.act(async () => {
      removeBooking(activeId);
    });
    expect(
      tree.root.findAllByProps({ testID: 'doctor-booked-badge-ananya' }),
    ).toHaveLength(0);
    await ReactTestRenderer.act(async () => {
      tree.unmount();
    });
  });

  test('BookingsScreen opens animated cancel modal and displays refund snackbar on confirm', async () => {
    jest.useFakeTimers();
    const dates = getUpcomingBookingDates('en');
    const { optimisticBooking, reconcilePromise } = submitBookingOptimistic({
      doctorId: 'ananya',
      title: 'Dr. Ananya Reddy',
      subtitle: 'General Physician',
      category: 'consult',
      patientName: 'Priya',
      dateISO: dates[0].iso,
      dateLabel: dates[0].fullLabel,
      slot: '09:30 AM',
      originalFee: 500,
      finalFee: 500,
    });
    jest.advanceTimersByTime(800);
    await reconcilePromise;

    const navigationMock = {
      navigate: jest.fn(),
      goBack: jest.fn(),
    } as unknown as React.ComponentProps<typeof BookingsScreen>['navigation'];

    let tree!: ReactTestRenderer.ReactTestRenderer;
    await ReactTestRenderer.act(async () => {
      tree = ReactTestRenderer.create(
        <BookingsScreen navigation={navigationMock} route={{ key: 'Bookings', name: 'Bookings' }} />,
      );
    });

    // Tap Cancel -> opens animated confirmation popup modal
    await ReactTestRenderer.act(async () => {
      tree.root
        .findByProps({ testID: `cancel-booking-${optimisticBooking.id}` })
        .props.onPress();
    });
    expect(
      tree.root.findByProps({ testID: 'cancel-booking-modal' }),
    ).toBeTruthy();

    // Confirm cancellation -> removes booking and shows 3–4 business days refund snackbar
    await ReactTestRenderer.act(async () => {
      tree.root
        .findByProps({ testID: 'cancel-modal-confirm-btn' })
        .props.onPress();
    });

    expect(getBookings()).toHaveLength(0);
    const snackbar = tree.root.findByProps({ testID: 'refund-snackbar' });
    expect(snackbar).toBeTruthy();
    const snackbarTexts = snackbar
      .findAll(node => typeof node.props?.children === 'string')
      .map(node => String(node.props.children));
    expect(
      snackbarTexts.some(text => text.includes('3 to 4 business days')),
    ).toBe(true);
    await ReactTestRenderer.act(async () => {
      tree.unmount();
    });
  });

  test('QuickBookingSheet with initialService=null renders all 10 doctors carousel and switches slots by doctor', async () => {
    jest.useFakeTimers();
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
    await ReactTestRenderer.act(async () => {
      jest.advanceTimersByTime(350);
    });

    expect(
      tree.root.findByProps({ testID: 'booking-doctors-carousel' }),
    ).toBeTruthy();

    // All 10 doctors should be rendered as selectable chips
    for (const doc of DOCTORS) {
      expect(
        tree.root.findByProps({ testID: `booking-doctor-chip-${doc.id}` }),
      ).toBeTruthy();
    }

    // Select Dr. Rahul Sharma -> afternoon/evening slots load
    await ReactTestRenderer.act(async () => {
      tree.root
        .findByProps({ testID: 'booking-doctor-chip-rahul' })
        .props.onPress();
    });
    await ReactTestRenderer.act(async () => {
      jest.advanceTimersByTime(350);
    });
    expect(
      tree.root.findByProps({ testID: 'booking-slot-rahul-04:00 PM' }),
    ).toBeTruthy();

    // Confirm Dr. Rahul Sharma -> dismiss sheet back to carousel or verify booking stored with doctorId
    await ReactTestRenderer.act(async () => {
      tree.root.findByProps({ testID: 'confirm-booking-btn' }).props.onPress();
    });
    expect(getBookings()[0]?.doctorId).toBe('rahul');

    // Return to select phase and check optimistic badge inside 10-doctor carousel
    await ReactTestRenderer.act(async () => {
      tree.root.findByProps({ enablePanDownToClose: true }).props.onDismiss();
      tree.root.findByProps({ enablePanDownToClose: true }).props.onChange(0);
    });
    await ReactTestRenderer.act(async () => {
      jest.advanceTimersByTime(350);
    });
    expect(
      tree.root.findByProps({ testID: 'booking-doctor-chip-booked-rahul' }),
    ).toBeTruthy();

    await ReactTestRenderer.act(async () => {
      tree.unmount();
    });
  });

  test('Force booking failure switch in ProfileScreen shows Booking failed UI (not confirmed) and recovers on retry', async () => {
    jest.useFakeTimers();

    // 1. Toggle sim-fail-booking-switch in ProfileScreen
    const profileNav = {
      navigate: jest.fn(),
      getParent: jest.fn(() => ({ reset: jest.fn() })),
    } as unknown as React.ComponentProps<typeof ProfileScreen>['navigation'];

    let profileTree!: ReactTestRenderer.ReactTestRenderer;
    await ReactTestRenderer.act(async () => {
      profileTree = ReactTestRenderer.create(
        <ProfileScreen
          navigation={profileNav}
          route={{ key: 'Profile', name: 'Profile' }}
        />,
      );
    });

    await ReactTestRenderer.act(async () => {
      profileTree.root
        .findByProps({ testID: 'sim-fail-booking-switch' })
        .props.onValueChange(true);
    });
    expect(shouldSimulateBookingFailure()).toBe(true);

    // 2. Open QuickBookingSheet -> doctors & slots load normally (no switch inside sheet)
    const sheetRef = React.createRef<BottomSheetModal>();
    let sheetTree!: ReactTestRenderer.ReactTestRenderer;
    await ReactTestRenderer.act(async () => {
      sheetTree = ReactTestRenderer.create(
        <QuickBookingSheet
          sheetRef={sheetRef}
          initialService={{
            doctorId: 'ananya',
            title: 'Dr. Ananya Reddy',
            subtitle: 'General Physician',
            category: 'consult',
            fee: 500,
          }}
          patientName="Priya"
          promoApplied={false}
          onConfirmed={jest.fn()}
        />,
      );
    });

    await ReactTestRenderer.act(async () => {
      sheetTree.root
        .findByProps({ enablePanDownToClose: true })
        .props.onChange(0);
    });
    await ReactTestRenderer.act(async () => {
      jest.advanceTimersByTime(350);
    });

    expect(
      sheetTree.root.findByProps({ testID: 'booking-slots-grid' }),
    ).toBeTruthy();
    expect(
      sheetTree.root.findAllByProps({ testID: 'booking-force-fail-switch' }),
    ).toHaveLength(0);

    const vibrateSpy = jest
      .spyOn(Vibration, 'vibrate')
      .mockImplementation(() => {});

    // 3. Confirm booking -> shows pending loader (no Booking confirmed flash) -> settles to Booking Failed hero
    await ReactTestRenderer.act(async () => {
      sheetTree.root
        .findByProps({ testID: 'confirm-booking-btn' })
        .props.onPress();
    });
    expect(
      sheetTree.root.findByProps({ testID: 'booking-pending-view' }),
    ).toBeTruthy();
    expect(
      sheetTree.root.findAllByProps({ testID: 'booking-success-view' }),
    ).toHaveLength(0);
    expect(
      sheetTree.root.findByProps({ testID: 'booking-sync-pending' }),
    ).toBeTruthy();

    await ReactTestRenderer.act(async () => {
      jest.advanceTimersByTime(800);
    });
    expect(
      sheetTree.root.findByProps({ testID: 'booking-failed-view' }),
    ).toBeTruthy();
    expect(
      sheetTree.root.findAllByProps({ testID: 'booking-success-view' }),
    ).toHaveLength(0);
    expect(
      sheetTree.root.findAllByProps({ testID: 'booking-view-bookings-btn' }),
    ).toHaveLength(0);
    expect(
      sheetTree.root.findAllByProps({ testID: 'booking-done-btn' }),
    ).toHaveLength(0);
    expect(
      sheetTree.root.findByProps({ testID: 'booking-failed-back-btn' }),
    ).toBeTruthy();
    expect(
      sheetTree.root.findByProps({ testID: 'booking-sync-failed' }),
    ).toBeTruthy();
    expect(vibrateSpy).not.toHaveBeenCalled();

    // 4. Turn switch OFF in ProfileScreen and tap Retry sync -> recovers to Booking confirmed + double-buzz
    await ReactTestRenderer.act(async () => {
      profileTree.root
        .findByProps({ testID: 'sim-fail-booking-switch' })
        .props.onValueChange(false);
    });
    expect(shouldSimulateBookingFailure()).toBe(false);

    await ReactTestRenderer.act(async () => {
      sheetTree.root
        .findByProps({ testID: 'booking-retry-sync-btn' })
        .props.onPress();
    });
    await ReactTestRenderer.act(async () => {
      jest.advanceTimersByTime(800);
    });
    expect(
      sheetTree.root.findByProps({ testID: 'booking-success-view' }),
    ).toBeTruthy();
    expect(
      sheetTree.root.findByProps({ testID: 'booking-sync-confirmed' }),
    ).toBeTruthy();
    expect(vibrateSpy).toHaveBeenCalled();
    vibrateSpy.mockRestore();

    await ReactTestRenderer.act(async () => {
      sheetTree.unmount();
      profileTree.unmount();
    });
  });

  test('ProfileScreen Delete bookings & Reset prescriptions buttons restore clean state and BookingsScreen deletes failed bookings directly', async () => {
    jest.useFakeTimers();
    const dates = getUpcomingBookingDates('en');

    // Create a failed booking and verify BookingsScreen deletes it without refund modal/snackbar
    const failedSub = submitBookingOptimistic(
      {
        doctorId: 'ananya',
        title: 'Dr. Ananya Reddy',
        subtitle: 'General Physician',
        category: 'consult',
        patientName: 'Priya',
        dateISO: dates[0].iso,
        dateLabel: dates[0].fullLabel,
        slot: '09:30 AM',
        originalFee: 500,
        finalFee: 500,
      },
      { simulateServerFailure: true },
    );
    jest.advanceTimersByTime(800);
    await failedSub.reconcilePromise;

    const bookingsNav = {
      navigate: jest.fn(),
      goBack: jest.fn(),
    } as unknown as React.ComponentProps<typeof BookingsScreen>['navigation'];

    let bookingsTree!: ReactTestRenderer.ReactTestRenderer;
    await ReactTestRenderer.act(async () => {
      bookingsTree = ReactTestRenderer.create(
        <BookingsScreen
          navigation={bookingsNav}
          route={{ key: 'Bookings', name: 'Bookings' }}
        />,
      );
    });

    await ReactTestRenderer.act(async () => {
      bookingsTree.root
        .findByProps({
          testID: `delete-failed-booking-${failedSub.optimisticBooking.id}`,
        })
        .props.onPress();
    });
    expect(getBookings()).toHaveLength(0);
    expect(
      bookingsTree.root.findAllByProps({ testID: 'refund-snackbar' }),
    ).toHaveLength(0);

    // Add a booking and a custom prescription, then clear both via ProfileScreen
    const confirmedSub = submitBookingOptimistic({
      doctorId: 'rahul',
      title: 'Dr. Rahul Sharma',
      subtitle: 'Cardiologist',
      category: 'consult',
      patientName: 'Priya',
      dateISO: dates[0].iso,
      dateLabel: dates[0].fullLabel,
      slot: '04:00 PM',
      originalFee: 900,
      finalFee: 900,
    });
    jest.advanceTimersByTime(800);
    await confirmedSub.reconcilePromise;
    expect(getBookings()).toHaveLength(1);

    const baselineRxCount = getPrescriptions().length;
    addPrescription({
      title: 'Custom Added Rx',
      doctorName: 'Dr. Ananya Reddy',
      scheduleNote: 'Morning',
    });
    expect(getPrescriptions()).toHaveLength(baselineRxCount + 1);

    const profileNav = {
      navigate: jest.fn(),
      getParent: jest.fn(() => ({ reset: jest.fn() })),
    } as unknown as React.ComponentProps<typeof ProfileScreen>['navigation'];

    let profileTree!: ReactTestRenderer.ReactTestRenderer;
    await ReactTestRenderer.act(async () => {
      profileTree = ReactTestRenderer.create(
        <ProfileScreen
          navigation={profileNav}
          route={{ key: 'Profile', name: 'Profile' }}
        />,
      );
    });

    await ReactTestRenderer.act(async () => {
      profileTree.root
        .findByProps({ testID: 'sim-clear-bookings-btn' })
        .props.onPress();
    });
    expect(getBookings()).toHaveLength(0);

    await ReactTestRenderer.act(async () => {
      profileTree.root
        .findByProps({ testID: 'sim-reset-rx-btn' })
        .props.onPress();
    });
    expect(getPrescriptions()).toHaveLength(baselineRxCount);

    await ReactTestRenderer.act(async () => {
      bookingsTree.unmount();
      profileTree.unmount();
    });
  });
});
