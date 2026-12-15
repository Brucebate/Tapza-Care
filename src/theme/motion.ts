/**
 * Deterministic motion durations and bezier curves from `tapza_care_design_system.md`.
 */
export const Motion = {
  duration: {
    stateChange: 100,
    toastEnter: 200,
    headerCollapse: 220,
    sheetExpand: 280,
    sectionReveal: 320,
    skeletonPulse: 750,
    exitPromptWindow: 2200,
  },
  delay: {
    none: 0,
    staggerStep: 70,
  },
  reveal: {
    offsetY: 22,
    initialScale: 0.985,
    viewportThreshold: 36,
  },
  bezier: {
    standard: [0.2, 0, 0, 1] as const,
  },
  festive: {
    flameFlickerMs: 950,
    toranSwayMs: 2400,
    rangoliRotateMs: 28000,
    lanternSwingMs: 2100,
    sparkleTwinkleMs: 1300,
    flameMinScale: 0.94,
    flameMaxScale: 1.1,
    lanternMaxDeg: 5,
    toranShiftPx: 3,
    sparkleMinScale: 0.85,
    sparkleMaxScale: 1.15,
  },
} as const;
