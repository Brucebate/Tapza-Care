import type { TranslationSchema } from './en';

export const hi: TranslationSchema = {
  common: {
    brandName: 'Tapza Care',
    stepIndicator: 'चरण {{current}} / {{total}}',
    goBack: 'पीछे जाएं',
    switchLanguageLabel: 'EN',
    switchLanguageA11y: 'ऐप की भाषा अंग्रेज़ी में बदलें',
  },
  onboardingWelcome: {
    badge: 'दैनिक देखभाल साथी',
    titleStart: 'समय पर देखभाल, ',
    titleItalic: 'हर दिन आसान।',
    subtitle:
      'दवाइयों का समय और रोज़ की देखभाल, एक शांत और आसान जगह पर।',
    features: {
      remindersTitle: 'दवाइयों की समय पर याद',
      remindersDescription:
        'सुबह, दोपहर और रात की खुराक के लिए समय पर सूचना।',
      routineTitle: 'साफ़ और सरल दिनचर्या',
      routineDescription:
        'आने वाली दवाइयाँ और देखभाल के काम एक नज़र में देखें।',
      familyTitle: 'पूरे परिवार के लिए उपयोगी',
      familyDescription:
        'बुज़ुर्गों के लिए आसान और परिवार के लिए पूरी तरह स्पष्ट।',
    },
    cta: 'शुरू करें',
  },
  onboardingSetup: {
    titleStart: 'अपनी देखभाल को ',
    titleItalic: 'व्यक्तिगत बनाएं।',
    subtitle:
      'अपनी पसंदीदा भाषा चुनें और बताएं कि यह देखभाल प्रोफ़ाइल किसके लिए है।',
    languageLabel: 'ऐप की भाषा',
    languages: {
      enTitle: 'English',
      enSubtitle: 'Continue in English',
      enBadge: 'Aa',
      hiTitle: 'हिन्दी',
      hiSubtitle: 'हिन्दी में उपयोग करें',
      hiBadge: 'अ',
    },
    patientNameLabel: 'मरीज़ का नाम',
    patientNamePlaceholder: 'जैसे, राजेश शर्मा',
    clearNameA11y: 'मरीज़ का नाम साफ़ करें',
    patientNameError: 'आगे बढ़ने के लिए कृपया मरीज़ का नाम दर्ज करें।',
    previewGreeting: '{{name}} के लिए देखभाल प्रोफ़ाइल तैयार है',
    helperNote: 'आप बाद में भी नाम या भाषा कभी भी बदल सकते हैं।',
    cta: 'Tapza Care में आगे बढ़ें',
  },
  home: {
    badge: 'आज की देखभाल',
    greetingPrefix: 'नमस्ते, ',
    defaultPatientName: 'मित्र',
    subtitle: 'आपका दैनिक स्वास्थ्य और दवाई साथी तैयार है।',
    profileCardTitle: 'सक्रिय देखभाल प्रोफ़ाइल',
    languageRowLabel: 'ऐप की भाषा',
    languageValueEn: 'English',
    languageValueHi: 'हिन्दी (Hindi)',
    switchLanguageButton: 'Switch to English',
    editProfileButton: 'प्रोफ़ाइल बदलें',
  },
};
