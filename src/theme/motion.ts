/**
 * Deterministic motion durations and bezier curves from `tapza_care_design_system.md`.
 */
export const Motion = {
  duration: {
    stateChange: 100,
    toastEnter: 200,
    headerCollapse: 220,
    sheetExpand: 280,
  },
  delay: {
    none: 0,
    staggerStep: 70,
  },
  bezier: {
    standard: [0.2, 0, 0, 1] as const,
  },
} as const;
