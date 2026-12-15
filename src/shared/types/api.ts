export type LayoutBackgroundKind = 'color' | 'gradient' | 'image';
export type ConfigTabScreen = 'home' | 'bookings' | 'prescriptions' | 'profile';
export type MedicineTiming = 'morning' | 'afternoon' | 'night';

export interface FestivalConfig {
  name: string;
  greeting: string;
  bannerImageUrl: string;
}

export interface LayoutThemeConfig {
  primary: string;
  secondary: string;
  background: string;
  surface: string;
  textPrimary: string;
  textSecondary: string;
  accent: string;
  festival?: FestivalConfig;
}

export interface LayoutTabConfig {
  id: string;
  label: string;
  icon: string;
  screen: ConfigTabScreen;
}

export interface LayoutSectionConfig {
  id: string;
  type: string;
  background: {
    kind: LayoutBackgroundKind;
    value: string;
  };
  title?: string;
  items: unknown[];
}

export interface LayoutConfig {
  version: number;
  theme: LayoutThemeConfig;
  tabs: LayoutTabConfig[];
  sections: LayoutSectionConfig[];
}

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  photoUrl: string;
  feeInr: number;
  languages: string[];
}

export interface Slot {
  id: string;
  doctorId: string;
  startsAt: string;
  endsAt: string;
  available: boolean;
}

export interface CreateBookingPayload {
  doctorId: string;
  slotId: string;
}

export interface ServerBooking {
  id: string;
  doctorId: string;
  slotId: string;
  status: 'confirmed';
  serverRef: string;
  createdAt: string;
}

export interface PrescriptionMedicine {
  id: string;
  name: string;
  dose: string;
  days: number;
  timing: MedicineTiming[];
}

export interface Prescription {
  id: string;
  issuedAt: string;
  doctorName: string;
  clinicName: string;
  medicines: PrescriptionMedicine[];
}

export class MockHttpError extends Error {
  status: number;
  code: string;

  constructor(status: number, code: string, message: string) {
    super(message);
    this.name = 'MockHttpError';
    this.status = status;
    this.code = code;
  }
}
