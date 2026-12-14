---
name: "Tapza Care — Mobile UI Design System"
description: "Accessible, calm, remote-configurable mobile healthcare design system for Tapza Care (React Native CLI + TypeScript)."
---

## Overview

Tapza Care is a patient-first mobile healthcare application by Tapza Technologies designed for Indian patients and their families—including older adults who value clear typography, generous touch targets, and straightforward navigation, as well as younger family members booking care on their behalf.

Inspired by the effortless card-based discoverability of modern Indian consumer apps while maintaining the calm trustworthiness of clinical care, the interface pairs crisp white surfaces and soft mint supporting containers with deep teal primary actions. Every screen is engineered for mid-range Android smartphones, React Native CLI + TypeScript implementation, and remote configuration—supporting seamless switching between a Normal Day theme and a Diwali Festival theme without structural changes.

## Colors

The palette anchors on deep teal (`#087F8C`) for primary actions and trust, supported by soft mint (`#DDF5EF`) and pale aqua (`#E6F4F5`) surfaces on a clean `#F7FAFA` canvas. Warm amber (`#F2B45B`) and saffron tones are reserved for Diwali festival promotions and highlights. Status colors never act alone—they are always paired with icons and explicit text labels.

```yaml
colors:
  primary: "#087F8C"
  primary-dark: "#075E66"
  on-primary: "#FFFFFF"
  secondary: "#DDF5EF"
  on-secondary: "#172B2B"
  background: "#F7FAFA"
  on-background: "#172B2B"
  surface: "#FFFFFF"
  on-surface: "#172B2B"
  surface-mint: "#EFF9F6"
  on-surface-mint: "#172B2B"
  surface-aqua: "#E6F4F5"
  on-surface-aqua: "#172B2B"
  surface-subtle: "#F2F6F6"
  text-primary: "#172B2B"
  text-secondary: "#687A7A"
  text-muted: "#526363"
  accent: "#F2B45B"
  on-accent: "#172B2B"
  accent-soft: "#FFF4E0"
  festival-primary: "#B85C00"
  on-festival-primary: "#FFFFFF"
  festival-surface: "#FFF9EE"
  festival-border: "#F5DEC0"
  success: "#23845B"
  on-success: "#FFFFFF"
  success-soft: "#E6F5EE"
  warning: "#B4690E"
  on-warning: "#101010"
  warning-soft: "#FEF3E2"
  error: "#C84545"
  on-error: "#FFFFFF"
  error-soft: "#FDECEC"
  border: "#E4ECEA"
  border-strong: "#C7D6D3"
  outline: "#687A7A"
```

## Typography

Tapza Care pairs **Plus Jakarta Sans** for headings, card titles, and button labels with **Instrument Sans** for highly legible body copy and **Red Hat Mono** for booking references and dosage codes. Body copy sits at 16px–18px with generous line heights so older adults and users with enlarged system fonts can read without strain or clipping. All currency (`₹`), timestamps, and reference IDs use `tabular-nums`.

```yaml
typography:
  display:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: -0.5px
  display-mobile:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.25px
  screen-title:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 32px
    letterSpacing: -0.2px
  section-heading:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 20px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: -0.1px
  card-title:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 17px
    fontWeight: 600
    lineHeight: 24px
  body-lg:
    fontFamily: "Instrument Sans"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 27px
  body:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
  caption:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
  label:
    fontFamily: "Instrument Sans"
    fontSize: 13px
    fontWeight: 600
    lineHeight: 18px
  button:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 20px
  mono:
    fontFamily: "Red Hat Mono"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
```

## Layout & Spacing

Built for Android smartphones (`390px` baseline width) using a strict **4px** spacing increment. Screen margins are `16px`, card internal padding is `16px`, and distinct home sections are separated by `20px`–`24px` vertical rhythm with alternating section backgrounds. Every interactive control meets or exceeds a `44 × 44` point touch target.

```yaml
spacing:
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 20px
  2xl: 24px
  3xl: 32px
  4xl: 40px
  section: 24px
  page-margin: 16px
```

## Elevation & Depth

Tapza Care uses **delicate hairline borders** (`1px solid #E4ECEA`) paired with **subtle ambient elevation** (`0 2px 8px rgba(23, 43, 43, 0.04)`) on cards and floating bottom bars. Heavy drop shadows, neon glows, and backdrop blurs are avoided to preserve crisp rendering performance on mid-range Android devices and ensure high text contrast for older adults.

## Shapes

Friendly, approachable rounded corners soften clinical formality while keeping cards structured and scannable. Interactive pills and chips use full rounding, cards use `16px`, buttons use `12px`, and bottom sheets use `24px` top corners.

```yaml
rounded:
  xs: 6px
  sm: 8px
  DEFAULT: 12px
  md: 16px
  lg: 20px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Motion is designed for **React Native Reanimated** and **Gesture Handler**: responsive, deterministic, and calming. Interactive press states respond in `100ms`, collapsible home headers interpolate smoothly with scroll offset (`220ms`), and bottom sheets settle with a damped spring curve (`280ms`). Nothing loops decoratively, and all animations respect reduced-motion preferences.

```yaml
motion:
  state-change:
    duration: 100ms
    delay: 0ms
    timingFunction: ease-out
  header-collapse:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  sheet-expand:
    duration: 280ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  toast-enter:
    duration: 200ms
    delay: 0ms
    timingFunction: ease-out
```

## Voice & Content Strategy

- **Tone:** Warm, reassuring, plain-spoken, and respectful—never clinical jargon or overly playful slang.
- **Capitalization:** Sentence case for headings, labels, and buttons (`Book a doctor`, `View prescription`, `Mark as taken`).
- **Action labels:** Clear verb-first labels (`Confirm appointment`, `Retry`, `View details`).
- **Localization readiness:** Short, concise labels designed to expand gracefully for **Hindi** and **Telugu** translations without clipping.
- **Formatting:** Indian Rupee (`₹`) with no unnecessary decimals (`₹499`, `₹650`), 12-hour clock (`10:30 AM`), and concise Indian clinic names in Hyderabad and Vijayawada.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Alert** → `@components/alert.html` — `alert-info`
- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Checkbox** → `@components/checkbox.html` — `checkbox-standard`, `checkbox-group`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Searchbar** → `@components/searchbar.html` — `searchbar-standard`, `searchbar-with-suggestions`
- **Skeleton** → `@components/skeleton.html` — `skeleton-text`, `skeleton-card`
- **Toast** → `@components/toast.html` — `toast-success`
- **Toggle** → `@components/toggle.html` — `toggle-standard`, `toggle-label`, `toggle-description`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
