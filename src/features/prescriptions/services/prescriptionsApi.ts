import { mockRequest } from '../../../shared/services/mockBackend';
import {
  type SavedPrescription,
  syncPrescriptionsFromServer,
} from '../../../shared/storage/careData';
import { MockHttpError, type Prescription } from '../../../shared/types/api';

/**
 * Fetches `GET /prescriptions` via the canonical mock backend and reconciles
 * into MMKV storage while preserving locally marked daily dose states.
 */
export async function fetchPrescriptions(): Promise<SavedPrescription[]> {
  try {
    const response = await mockRequest<Prescription[]>(
      'GET',
      '/prescriptions',
    );
    return syncPrescriptionsFromServer(response.data);
  } catch (error) {
    if (error instanceof MockHttpError) {
      throw new Error(error.code);
    }
    throw error;
  }
}
