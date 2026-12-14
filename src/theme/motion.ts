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
} as const;
