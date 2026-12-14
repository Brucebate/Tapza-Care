import { useCallback, useEffect, useState } from 'react';
import {
  type CareBooking,
  getBookings,
  subscribeBookings,
} from '../../../shared/storage/careData';

/**
 * React hook subscribing to live MMKV bookings updates (including optimistic
 * inserts, background mock reconciliation, and cancellations).
 */
export function useBookings() {
  const [bookings, setBookings] = useState<CareBooking[]>(() => getBookings());

  useEffect(() => {
    setBookings(getBookings());
    return subscribeBookings(next => {
      setBookings(next);
    });
  }, []);

  const refreshBookings = useCallback(() => {
    setBookings(getBookings());
  }, []);

  const findDoctorBooking = useCallback(
    (doctorId: string, names: readonly string[]): CareBooking | undefined =>
      bookings.find(
        booking =>
          booking.status !== 'sync_failed' &&
          (booking.doctorId === doctorId || names.includes(booking.title)),
      ),
    [bookings],
  );

  return {
    bookings,
    refreshBookings,
    findDoctorBooking,
  };
}
