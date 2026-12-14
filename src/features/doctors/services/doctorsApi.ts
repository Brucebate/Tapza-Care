import {
  getMockNetworkConfig,
  shouldSimulateFailure,
  simulateNetworkDelay,
} from '../../../shared/services/mockNetworkConfig';
import { DOCTORS, type DoctorProfile } from '../data/doctors';

/**
 * Fetches available doctors honoring global mock latency, failure, and empty-list switches.
 */
export async function fetchDoctors(): Promise<readonly DoctorProfile[]> {
  await simulateNetworkDelay('list');

  if (shouldSimulateFailure()) {
    throw new Error('DOCTORS_FETCH_FAILED');
  }

  if (getMockNetworkConfig().emptyDoctors) {
    return [];
  }

  return DOCTORS;
}
