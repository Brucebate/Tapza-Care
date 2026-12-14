export const en = {
  common: {
    brandName: 'Tapza Care',
    stepIndicator: 'Step {{current}} of {{total}}',
    goBack: 'Go back',
    switchLanguageLabel: 'हिन्दी',
    switchLanguageA11y: 'Switch app language to Hindi',
  },
  tabs: {
    home: 'Home',
    bookings: 'Bookings',
    prescriptions: 'Prescriptions',
    profile: 'Profile',
  },
  onboardingWelcome: {
    badge: 'Personal Care Companion',
    titleStart: 'Care that feels ',
    titleItalic: 'effortless.',
    subtitle:
      'Keep medicines and daily care schedules organized in one calm place.',
    features: {
      remindersTitle: 'Timely dose reminders',
      remindersDescription:
        'Gentle alerts for morning, afternoon, and night doses.',
      routineTitle: 'Clear daily routine',
      routineDescription:
        'See upcoming medicines and care tasks at a glance.',
      familyTitle: 'Built for the whole family',
      familyDescription:
        'Simple for elders and reassuring for family caregivers.',
    },
    cta: 'Get started',
  },
  onboardingSetup: {
    titleStart: 'Personalize ',
    titleItalic: 'your care.',
    subtitle:
      'Choose your preferred app language and tell us who we are caring for.',
    languageLabel: 'App language',
    languages: {
      enTitle: 'English',
      enSubtitle: 'Continue in English',
      enBadge: 'Aa',
      hiTitle: 'हिन्दी',
      hiSubtitle: 'हिन्दी में उपयोग करें',
      hiBadge: 'अ',
    },
    patientNameLabel: 'Patient name',
    patientNamePlaceholder: 'e.g., Rajesh Sharma',
    clearNameA11y: 'Clear patient name',
    patientNameError: "Please enter the patient's name to continue.",
    previewGreeting: 'Care profile ready for {{name}}',
    helperNote: 'You can change your name or language anytime later.',
    cta: 'Continue to Tapza Care',
  },
  home: {
    badge: "Today's care space",
    greetingPrefix: 'Hello, ',
    defaultPatientName: 'Friend',
    subtitle: 'Your daily health and medication companion is ready.',
    profileCardTitle: 'Daily care summary',
    languageRowLabel: 'App language',
    languageValueEn: 'English',
    languageValueHi: 'हिन्दी (Hindi)',
    switchLanguageButton: 'Switch to हिन्दी',
    editProfileButton: 'Edit onboarding',
  },
  bookings: {
    badge: 'Care appointments',
    title: 'Your bookings',
    subtitle: 'Upcoming doctor consultations and lab visits appear here.',
    emptyTitle: 'No bookings yet',
    emptyDescription:
      'When you schedule a clinic visit or home sample pickup, your booking details will stay organized here.',
  },
  prescriptions: {
    badge: 'Digital records',
    title: 'Your prescriptions',
    subtitle: 'View doctor notes, active medicines, and dosage schedules.',
    emptyTitle: 'No prescriptions added',
    emptyDescription:
      'Upload or save a prescription to keep morning, afternoon, and night medicine reminders in sync.',
  },
  profile: {
    badge: 'Patient account',
    title: 'Care profile',
    subtitle: 'Manage patient details and app language preferences.',
    patientNameLabel: 'Patient name',
    languageLabel: 'App language',
    switchLanguageButton: 'Switch to हिन्दी',
    editOnboardingButton: 'Update name & onboarding',
  },
} as const;

export type TranslationSchema = {
  common: {
    brandName: string;
    stepIndicator: string;
    goBack: string;
    switchLanguageLabel: string;
    switchLanguageA11y: string;
  };
  tabs: {
    home: string;
    bookings: string;
    prescriptions: string;
    profile: string;
  };
  onboardingWelcome: {
    badge: string;
    titleStart: string;
    titleItalic: string;
    subtitle: string;
    features: {
      remindersTitle: string;
      remindersDescription: string;
      routineTitle: string;
      routineDescription: string;
      familyTitle: string;
      familyDescription: string;
    };
    cta: string;
  };
  onboardingSetup: {
    titleStart: string;
    titleItalic: string;
    subtitle: string;
    languageLabel: string;
    languages: {
      enTitle: string;
      enSubtitle: string;
      enBadge: string;
      hiTitle: string;
      hiSubtitle: string;
      hiBadge: string;
    };
    patientNameLabel: string;
    patientNamePlaceholder: string;
    clearNameA11y: string;
    patientNameError: string;
    previewGreeting: string;
    helperNote: string;
    cta: string;
  };
  home: {
    badge: string;
    greetingPrefix: string;
    defaultPatientName: string;
    subtitle: string;
    profileCardTitle: string;
    languageRowLabel: string;
    languageValueEn: string;
    languageValueHi: string;
    switchLanguageButton: string;
    editProfileButton: string;
  };
  bookings: {
    badge: string;
    title: string;
    subtitle: string;
    emptyTitle: string;
    emptyDescription: string;
  };
  prescriptions: {
    badge: string;
    title: string;
    subtitle: string;
    emptyTitle: string;
    emptyDescription: string;
  };
  profile: {
    badge: string;
    title: string;
    subtitle: string;
    patientNameLabel: string;
    languageLabel: string;
    switchLanguageButton: string;
    editOnboardingButton: string;
  };
};
