import { Palette } from '../../theme/colors';
import type { Doctor, LayoutConfig, Prescription } from '../types/api';

export const MOCK_DOCTORS: Doctor[] = [
  {
    id: 'ananya',
    name: 'Dr. Ananya Reddy',
    specialty: 'General Physician',
    photoUrl: 'local://doctor_1',
    feeInr: 500,
    languages: ['English', 'Telugu', 'Hindi'],
  },
  {
    id: 'rahul',
    name: 'Dr. Rahul Sharma',
    specialty: 'Cardiologist',
    photoUrl: 'local://doctor_2',
    feeInr: 900,
    languages: ['English', 'Hindi'],
  },
  {
    id: 'meera',
    name: 'Dr. Meera Nair',
    specialty: 'Pediatrician',
    photoUrl: 'local://doctor_3',
    feeInr: 600,
    languages: ['English', 'Hindi', 'Malayalam'],
  },
  {
    id: 'vikram',
    name: 'Dr. Vikram Rao',
    specialty: 'Diabetologist',
    photoUrl: 'local://doctor_4',
    feeInr: 750,
    languages: ['English', 'Telugu', 'Hindi'],
  },
  {
    id: 'priya',
    name: 'Dr. Priya Verma',
    specialty: 'Dermatologist',
    photoUrl: 'local://doctor_5',
    feeInr: 650,
    languages: ['English', 'Hindi'],
  },
  {
    id: 'karthik',
    name: 'Dr. Karthik Deshmukh',
    specialty: 'Orthopedic Specialist',
    photoUrl: 'local://doctor_2',
    feeInr: 850,
    languages: ['English', 'Hindi', 'Marathi'],
  },
  {
    id: 'sunita',
    name: 'Dr. Sunita Kulkarni',
    specialty: 'Gynecologist',
    photoUrl: 'local://doctor_3',
    feeInr: 800,
    languages: ['English', 'Hindi', 'Telugu'],
  },
  {
    id: 'arvind',
    name: 'Dr. Arvind Joshi',
    specialty: 'ENT Specialist',
    photoUrl: 'local://doctor_4',
    feeInr: 550,
    languages: ['English', 'Hindi'],
  },
  {
    id: 'sneha',
    name: 'Dr. Sneha Iyer',
    specialty: 'Ophthalmologist',
    photoUrl: 'local://doctor_1',
    feeInr: 600,
    languages: ['English', 'Tamil', 'Hindi'],
  },
  {
    id: 'kavita',
    name: 'Dr. Kavita Menon',
    specialty: 'Neurologist',
    photoUrl: 'local://doctor_5',
    feeInr: 1100,
    languages: ['English', 'Hindi', 'Malayalam'],
  },
];

export const MOCK_PRESCRIPTIONS: Prescription[] = [
  {
    id: 'rx_default_1',
    issuedAt: '2026-12-10T09:30:00.000Z',
    doctorName: 'Dr. Rahul Sharma',
    clinicName: 'Arogya Heart Centre, Banjara Hills, Hyderabad',
    medicines: [
      {
        id: 'med_amlodipine',
        name: 'Amlodipine',
        dose: '5mg · Before breakfast',
        days: 30,
        timing: ['morning'],
      },
      {
        id: 'med_metformin',
        name: 'Metformin',
        dose: '500mg · After meals',
        days: 30,
        timing: ['morning', 'night'],
      },
      {
        id: 'med_atorvastatin',
        name: 'Atorvastatin',
        dose: '10mg · At bedtime',
        days: 30,
        timing: ['night'],
      },
    ],
  },
  {
    id: 'rx_default_2',
    issuedAt: '2026-12-13T11:15:00.000Z',
    doctorName: 'Dr. Ananya Reddy',
    clinicName: 'Jubilee Care Clinic, Hyderabad',
    medicines: [
      {
        id: 'med_paracetamol',
        name: 'Paracetamol',
        dose: '650mg · After meals',
        days: 5,
        timing: ['morning', 'afternoon', 'night'],
      },
      {
        id: 'med_vitc',
        name: 'Vitamin C + Zinc',
        dose: '500mg · After lunch',
        days: 15,
        timing: ['afternoon'],
      },
    ],
  },
  {
    id: 'rx_default_3',
    issuedAt: '2026-12-05T16:00:00.000Z',
    doctorName: 'Dr. Karthik Deshmukh',
    clinicName: 'Deccan Spine & Ortho, Vijayawada',
    medicines: [
      {
        id: 'med_vitd3',
        name: 'Vitamin D3',
        dose: '60,000 IU · After breakfast',
        days: 8,
        timing: ['morning'],
      },
      {
        id: 'med_calcium',
        name: 'Calcium Citrate',
        dose: '500mg · After dinner',
        days: 30,
        timing: ['night'],
      },
    ],
  },
];

export const NORMAL_LAYOUT_CONFIG: LayoutConfig = {
  version: 2,
  theme: {
    primary: Palette.tealPrimary,
    secondary: Palette.mintSecondary,
    background: Palette.canvas,
    surface: Palette.white,
    textPrimary: Palette.inkPrimary,
    textSecondary: Palette.inkSecondary,
    accent: Palette.amberAccent,
  },
  tabs: [
    { id: 'tab_home', label: 'Home', icon: 'home', screen: 'home' },
    { id: 'tab_bookings', label: 'Bookings', icon: 'calendar', screen: 'bookings' },
    {
      id: 'tab_rx',
      label: 'Prescriptions',
      icon: 'clipboard',
      screen: 'prescriptions',
    },
    { id: 'tab_profile', label: 'Profile', icon: 'user', screen: 'profile' },
  ],
  sections: [
    {
      id: 'sec_wellness',
      type: 'wellness_bento',
      background: {
        kind: 'gradient',
        value: `${Palette.aquaSurface},${Palette.mintSurface},${Palette.canvas}`,
      },
      title: 'Family Wellness',
      items: [],
    },
    {
      id: 'sec_categories',
      type: 'categories',
      background: { kind: 'color', value: Palette.white },
      items: ['consult', 'labTests', 'pharmacy', 'vaccine'],
    },
    {
      id: 'sec_services',
      type: 'service_spotlight',
      background: { kind: 'color', value: Palette.canvas },
      items: [],
    },
    {
      id: 'sec_promo',
      type: 'promo_banner',
      background: { kind: 'color', value: Palette.canvas },
      title: 'Senior Care Plan',
      items: [],
    },
    {
      id: 'sec_offers',
      type: 'bank_offers',
      background: { kind: 'color', value: Palette.canvas },
      items: ['kotak', 'hdfc', 'icici'],
    },
    {
      id: 'sec_quick_actions',
      type: 'quick_actions',
      background: { kind: 'color', value: Palette.canvas },
      title: 'Quick actions',
      items: ['book', 'prescriptions', 'reminders', 'family'],
    },
    {
      id: 'sec_doctors',
      type: 'doctors_carousel',
      background: { kind: 'color', value: Palette.white },
      title: 'Available Doctors',
      items: MOCK_DOCTORS.slice(0, 3),
    },
    {
      id: 'sec_unknown_future_card',
      type: 'experimental_telemetry_widget',
      background: { kind: 'color', value: Palette.canvas },
      items: [],
    },
  ],
};

export const FESTIVAL_LAYOUT_CONFIG: LayoutConfig = {
  ...NORMAL_LAYOUT_CONFIG,
  version: 3,
  theme: {
    primary: Palette.festivalPrimary,
    secondary: Palette.amberSoft,
    background: Palette.festivalSurface,
    surface: Palette.white,
    textPrimary: Palette.inkPrimary,
    textSecondary: Palette.inkMuted,
    accent: Palette.amberAccent,
    festival: {
      name: 'Diwali Care Fest',
      greeting: 'Warm Diwali wishes · Up to 25% off family health checkups',
      bannerImageUrl: 'local://festival_banner',
    },
  },
  sections: [
    {
      ...NORMAL_LAYOUT_CONFIG.sections[0],
      background: {
        kind: 'gradient',
        value: `${Palette.festivalCreamStart},${Palette.festivalCreamMid},${Palette.festivalSurface}`,
      },
    },
    {
      id: 'sec_festival_greeting',
      type: 'festival_banner',
      background: {
        kind: 'gradient',
        value: `${Palette.festivalCreamStart},${Palette.amberSoft}`,
      },
      title: 'Diwali Care Fest',
      items: [],
    },
    ...NORMAL_LAYOUT_CONFIG.sections.slice(1).map(section => ({
      ...section,
      background: {
        kind: 'color' as const,
        value:
          section.type === 'categories' || section.type === 'doctors_carousel'
            ? Palette.white
            : Palette.festivalSurface,
      },
    })),
  ],
};
