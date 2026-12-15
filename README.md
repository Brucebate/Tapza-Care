# Tapza Care

A mobile healthcare companion built with **Bare React Native (`0.89.0`)**, **React `19.3.0`**, **TypeScript (strict mode)**, and **React Native New Architecture (`newArchEnabled=true`)**.

Patients can discover doctors and care packages in Hyderabad clinics, pick dates and time slots in a gesture-driven bottom sheet with optimistic confirmation and conflict handling (`201` / `409`), track prescriptions across a **Morning / Afternoon / Night** dose schedule, switch live between **English** and **हिन्दी**, and test server-driven UI themes (Normal Day vs. animated Diwali Festival) and network resilience controls directly inside the app.

---

## Try the Android APK (GitHub Release)

Reviewers can install the signed release build directly without setting up React Native or Android Studio:

1. Open **[GitHub Releases](https://github.com/Brucebate/Tapza-Care/releases)** (or jump to **[Latest Release](https://github.com/Brucebate/Tapza-Care/releases/latest)**).
2. Expand **Assets** and download **`TapzaCare.apk`** (~96 MB).
3. Install on an Android device or emulator:
   - **On device:** Open the downloaded `.apk` and allow *"Install unknown apps"* if prompted.
   - **Via ADB (PowerShell):**
     ```powershell
     adb install -r path\to\TapzaCare.apk
     ```
4. **Explore runtime features in-app:** Open the **Profile** tab → **Mock Network & Resilience** to toggle **Festival theme (`/config`)** (live Diwali UI), **Slow network**, **Fail config & API fetches**, **Force booking sync failure**, and **Simulate empty doctors list**.

---

## Demo Video & Screenshots

### App Walkthrough Video
- **[Watch / Download Demo Video (`src/docs/tapzacareVideo.mp4`, ~98 MB)](src/docs/tapzacareVideo.mp4)**  
  *For reviewers on GitHub:* Because the video is ~98 MB in the repository, click the link above and choose **View raw** (or download it locally from `src/docs/tapzacareVideo.mp4`) to play the full walkthrough.

### Screenshots

| Home (Normal Day) | Home (Diwali Config) | Profile & QA Switches |
| :---: | :---: | :---: |
| <img src="src/docs/tapzaa1.jpeg" width="220" alt="Home Screen - Normal Day Theme" /> | <img src="src/docs/tapza2.jpeg" width="220" alt="Home Screen - Diwali Festival Theme" /> | <img src="src/docs/tapzass3.jpeg" width="220" alt="Profile & Mock Resilience Switches" /> |

| Bookings Tab | Booking Bottom Sheet | Booking Confirmed |
| :---: | :---: | :---: |
| <img src="src/docs/tapza4.jpeg" width="220" alt="Bookings Screen" /> | <img src="src/docs/tapza5.jpeg" width="220" alt="Gesture-Driven Booking Bottom Sheet" /> | <img src="src/docs/tapza6.jpeg" width="220" alt="Booking Confirmed Lottie State" /> |

---

## Table of Contents
1. [Try the Android APK (GitHub Release)](#try-the-android-apk-github-release)
2. [Demo Video & Screenshots](#demo-video--screenshots)
3. [How to Run](#how-to-run)
4. [Testing Mock Resilience & Runtime Config In-App](#testing-mock-resilience--runtime-config-in-app)
5. [Folder Structure & Why](#folder-structure--why)
6. [Architectural Decisions](#architectural-decisions)
7. [Runtime Config Architecture (`GET /config`)](#runtime-config-architecture-get-config)
8. [What We Cut & Why (Remaining Scope)](#what-we-cut--why-remaining-scope)
9. [Honest Time Spent](#honest-time-spent)

---

## How to Run

### Prerequisites
- **Node.js** `>= 22.11.0` (`package.json` engine requirement)
- **Android Studio / JDK 17+** (for Android emulator or device builds)
- **Xcode + CocoaPods** on macOS (for iOS builds)

### Install & Start (Windows PowerShell 5.1)

> Note: Commands below use PowerShell 5.1 syntax (`;` and `$LASTEXITCODE` instead of Bash `&&`).

```powershell
# 1. Install JavaScript dependencies
npm install

# 2. Start Metro bundler
npm run start
```

In a second terminal:

```powershell
# Run Android app
npm run android

# Or on macOS for iOS:
# cd ios; bundle exec pod install; cd ..
# npm run ios
```

### Code Quality & Verification Commands

```powershell
# Typecheck, lint, and run all Jest suites sequentially
npx tsc --noEmit; if ($LASTEXITCODE -eq 0) { npm run lint }; if ($LASTEXITCODE -eq 0) { npm test }
```

- **Current automated suite:** `6` Jest test suites (`28` tests total) covering onboarding persistence, EN/HI i18n, Home section rendering, canonical mock endpoints (`201` / `409`), booking states + double-buzz haptics, Morning/Afternoon/Night prescription adherence, Diwali SVG/theme rendering, double-back exit snackbar, and mock resilience switches.

---

## Testing Mock Resilience & Runtime Config In-App

Open the **Profile** tab → **Mock Network & Resilience** card to toggle live runtime behaviors persisted in MMKV:

| Control | What It Simulates |
| :--- | :--- |
| **Slow network (2.2s latency)** | Delays `GET /config`, `/doctors`, `/slots`, and `POST /bookings` (`1.5s–2.2s`) to surface shape-matched Reanimated skeletons (`HomeSkeleton`, `DoctorsSkeleton`, slot/booking skeletons). |
| **Fail config & API fetches** | Forces `500` errors on `/config`, `/doctors`, and `/slots` while keeping Home usable via last-good MMKV config cache and non-blocking Retry banners. |
| **Force booking sync failure** | Keeps doctors/slots working while forcing `POST /bookings` to fail (`sync_failed`), showing the confirming loader → `Failed.json` **"Booking failed"** hero + **Retry sync** / **Go back** recovery. |
| **Simulate empty doctors list** | Returns `[]` from `GET /doctors` to test empty states across Home and All Doctors while keeping search/prescriptions usable. |
| **Festival theme (`/config`)** | Switches `GET /config` to `FESTIVAL_LAYOUT_CONFIG`: applies Diwali marigold/bronze theme across all 4 tabs, changes hero greeting to **"Happy Diwali, \<Name\>"**, adds the Diwali Care Fest banner, and enables animated/movable Diwali SVGs. |
| **Clear cached config / Reset switches** | Wipes `tapza.cachedHomeConfig` (revealing the cold-start `HomeSkeleton` on next Home load) or resets all mock switches. |
| **Delete bookings / Reset prescriptions** | Clears all bookings + server-reserved slots (`409` resets) and restores custom/modified prescriptions back to the 3 initial seeded records. |

---

## Folder Structure & Why

```text
src/
├── assets/
│   ├── bootsplash/           # Native splash logo & assets generated via react-native-bootsplash
│   ├── fonts/                # Static TTF weights (Instrument Serif & Plus Jakarta Sans)
│   ├── icons/                # App icon / Tapza mark
│   ├── images/doctors/       # Local doctor portraits mapped from mock photoUrl refs
│   ├── lottie/               # Bundled animations (successpayment.json, Failed.json, stealdeal.json)
│   └── svg/                  # Pure vector components (Bank logos, Bento/Quick icons, Animated Diwali SVGs)
├── features/                 # Vertical feature slices (screens + UI + hooks + services stay localized)
│   ├── bookings/             # BookingsScreen, CancelBookingModal, useBookings hook, bookingApi
│   ├── doctors/              # DoctorsScreen (10-doctor directory + search), DoctorsSkeleton, doctorsApi
│   ├── home/                 # HomeScreen, HomeHeroHeader, StickySearchHeader, SectionBand, QuickBookingSheet, configService, useDoubleBackExit
│   ├── onboarding/           # Unified 2-step OnboardingScreen + OnboardingWelcomeContent / SetupContent
│   ├── prescriptions/        # PrescriptionsScreen, PrescriptionDetailScreen (Morning/Afternoon/Night), prescriptionsApi
│   └── profile/              # ProfileScreen (patient info, language switcher, mock QA switches & reset tools)
├── navigation/               # RootNavigator (native stack + BootSplash.hide) & FloatingTabBar (config-driven tabs)
├── shared/
│   ├── components/           # Cross-feature UI primitives (PrimaryButton, AnimatedToggleSwitch, SkeletonBox, ViewportReveal)
│   ├── i18n/                 # i18next setup + typed EN & HI translation schemas
│   ├── services/             # Canonical mockBackend router, mockData fixtures, mockNetworkConfig
│   ├── storage/              # MMKV instance, onboarding profile, bookings/prescriptions/reminders pub-sub store
│   ├── types/                # Navigation param lists & canonical REST contract types (api.ts)
│   └── utils/                # Responsive scaling helpers (responsive.ts) & Vibration double-buzz helper (haptics.ts)
└── theme/                    # Zero-hardcoding design tokens (colors, fonts, typography, spacing, radii, shadows, motion) + ThemeContext
```

### Why This Structure
1. **Feature-sliced isolation (`src/features/<domain>/`):** Everything needed for a domain (`screens/`, `components/`, `hooks/`, `services/`) sits together instead of sprawling across global `screens/` and `components/` bags, making feature edits and deletions low-risk.
2. **Colocated separated styles (`*.styles.ts`):** Every screen and component keeps its `StyleSheet.create(...)` out of JSX files, consuming tokens from `src/theme/` and scaling helpers from `src/shared/utils/responsive.ts` (`Math.max(44, normalize(...))` touch-target guards).
3. **Clear boundary between API & UI models (`src/shared/`):** Canonical REST shapes live in `src/shared/types/api.ts` and `src/shared/services/mockBackend.ts`, while `doctorsApi`, `bookingApi`, `configService`, and `prescriptionsApi` adapt payloads cleanly into localized EN/HI view models.

---

## Architectural Decisions

1. **Bare React Native `0.89.0` + New Architecture + MMKV (`v4`)**  
   Chose MMKV backed by `react-native-nitro-modules` instead of `AsyncStorage` for synchronous reads on launch (instant onboarding route check, zero flicker on cached `/config`, and fast pub-sub persistence for bookings and medicine doses).
2. **Strict Design System Tokens (`src/theme/`) with Zero Hardcoding**  
   All palette colors, static font mappings (`Instrument Serif` + `Plus Jakarta Sans`), 4px spacing grid, radii, hairline elevation, and motion durations live strictly under `src/theme/`. Static TTF weights are mapped directly without numeric `fontWeight` mismatches across Android/iOS.
3. **Canonical Mock Backend Router (`mockRequest`)**  
   Bundled an in-process router in `src/shared/services/mockBackend.ts` supporting `GET /config`, `GET /doctors`, `GET /slots?doctorId=&date=YYYY-MM-DD`, `POST /bookings` (`201` / `409 SLOT_ALREADY_TAKEN`), and `GET /prescriptions` rather than running an external `json-server` process so the mobile app and Jest tests run out of the box offline.
4. **Honest 3-State Optimistic Booking Flow (`pending_sync` → `confirmed` / `sync_failed`)**  
   Tapping **Confirm booking** writes an optimistic `pending_sync` record immediately (updating doctor cards and Bookings tab live) while rendering a confirming loader hero (`ActivityIndicator`) in `QuickBookingSheet` rather than flashing `"Booking confirmed!"` prematurely. Only on `201` settlement does it reveal `successpayment.json` + trigger the built-in `Vibration` double-buzz (`[0, 45, 75, 65]` Android / dual pulse iOS); on `409` or `500`, it transitions directly to `Failed.json` + **"Booking failed"** with **Retry sync**, **Pick another slot**, and **Go back**.
5. **Lightweight Vector SVGs & UI-Thread Reanimated Motion**  
   Bank logos, wellness tiles, quick actions, and Diwali decorations (`DiyaSvgIcon`, `ToranGarlandSvg`, `RangoliMandalaSvg`, `FestiveLanternSvg`, `FestiveSparkleSvg`) are pure `react-native-svg` components driven by `react-native-reanimated` (`withRepeat`, `Gesture.Pan` spring-back on lanterns, `useAnimatedScrollHandler` hero parallax & viewport reveal), avoiding heavy raster assets.
6. **Android AGP 9 Opt-Out Preservation (`android/gradle.properties`)**  
   Kept React Native `0.89.0`'s `android.builtInKotlin=false` and `android.newDsl=false` flags in place because several installed community native modules still apply `org.jetbrains.kotlin.android` / legacy AGP DSL hooks.

---

## Runtime Config Architecture (`GET /config`)

`GET /config` returns a `LayoutConfig` JSON payload (`version`, `theme`, `tabs[]`, `sections[]`) that mutates the live app without rebuilding or reloading JS:

- **Reactive `ThemeProvider` (`src/theme/ThemeContext.tsx`):** Wraps `RootNavigator` in `App.tsx`, subscribes to `subscribeMockNetworkConfig`, fetches `GET /config`, caches every valid payload in MMKV (`tapza.cachedHomeConfig`), and falls back gracefully to cached or default config if `GET /config` fails.
- **App-Wide Palette Switching:** `themeColors`, `isFestival`, `heroGradient`, and `wellnessGradient` propagate dynamically across:
  - `FloatingTabBar` (tab order, English labels, icons, and active indicator colors from `LayoutConfig.tabs`)
  - `PrimaryButton` gradients (`teal` vs. `festivalPrimaryAction`)
  - Every `HomeScreen` band (`HomeHeroHeader` `"Happy Diwali"` greeting + Diwali SVGs, `StickySearchHeader`, `FestivalBanner`, `FamilyWellnessSection`, `HomeCategoriesStrip`, `CategoryServicesSection`, `SeniorCarePromo`, `OfferStripBanner`, `QuickActionsSection`, `AvailableDoctorsSection`)
  - `BookingsScreen`, `PrescriptionsScreen`, `PrescriptionDetailScreen`, `ProfileScreen`, and `HomeScreen`'s double-back exit snackbar.
- **Section Band Renderer & Forward Compatibility:** `HomeScreen` iterates `activeConfig.sections[]` inside `<SectionBand background={section.background}>` supporting `'color'`, `'gradient'`, and `'image'` bands, and safely skips any unrecognized `section.type` (`experimental_telemetry_widget` in `mockData.ts`) without crashing.

---

## What We Cut & Why (Remaining Scope)

To deliver a thoroughly tested, reliable core experience within the timebox, the following features were intentionally deferred:

1. **Local Notifications for Medicine & Appointment Reminders**  
   - *What's built:* Complete **Morning / Afternoon / Night** prescription schedules, live daily adherence progress bars, quick medicine reminders sheet, and MMKV persistence.  
   - *Why cut:* Native local scheduling (`@notifee/react-native` or custom Android `AlarmManager` / iOS `UNUserNotificationCenter` bridges) adds Android 13+ exact-alarm/post-notification permission flows and native build surface area that can be added cleanly on top of the existing `Prescriptions` / `Reminders` store later.
2. **Dark Mode Driven by `/config`**  
   - *What's built:* App-level runtime theme switching via `GET /config` (`Normal Day` light clinical palette and warm `Diwali Festival` palette) with verified contrast ratios.  
   - *Why cut:* Supporting a third dark surface mode requires duplicating dark-safe gradients, shadows, borders, and multi-tone SVG fills (`IconPalette`) across all custom illustrations without regressing readability.
3. **Deep Links (Universal Links & App Links)**  
   - *What's built:* Typed `RootStackParamList` & `MainTabParamList` routes (`Onboarding`, `MainTabs`, `Doctors`, `PrescriptionDetail`).  
   - *Why cut:* External URI scheme / App Link linking (`tapza://doctor/:id`, `AndroidManifest.xml` intent filters, Apple Associated Domains) was unnecessary for showcasing the in-app flows and easy to wire via React Navigation's `linking` config later.
4. **Secondary Enhancements Across Bookings, Prescriptions & Profile**  
   - Cut invoice/receipt PDF export, post-visit doctor reviews, prescription OCR/camera upload, multi-patient family profile switching inside Profile, and live Festival theming on pushed stack/modal overlays (`DoctorsScreen`, `QuickBookingSheet`, `OnboardingScreen`), focusing effort on booking state reliability (`201` / `409` / optimistic sync / retry / cancel refund), Morning/Afternoon/Night adherence, and full runtime config/resilience QA tooling.

---

## Honest Time Spent

Measured from the repository commit history (`git log`) across two focused sessions:

| Session / Phase | Window (IST) | Approx. Time | What Was Built |
| :--- | :--- | :--- | :--- |
| **Session 1 — Core Foundation, UI, Booking & Resilience** | Dec 14 `18:36` – Dec 15 `03:36` | ~9.0 hrs | Bare RN `0.89` scaffolding, BootSplash, custom fonts, `src/theme/` zero-hardcoding system, feature-sliced architecture, responsive utils, 2-step EN/HI Onboarding, 4-tab animated `FloatingTabBar`, Zepto-style parallax Home + 10-doctor carousel/search, gesture booking sheet + optimistic UI + Lottie + modal/snackbar, Morning/Afternoon/Night prescriptions, mock network QA switches + MMKV config cache + skeletons, double-buzz haptics, initial Jest suites & `AI_LOG.md`. |
| **Session 2 — Canonical Mock Backend, Animated Diwali Mode & Polish** | Dec 15 `~11:30` – `13:25` | ~2.0 hrs | Canonical `mockRequest` router (`GET /config`, `/doctors`, `/slots`, `POST /bookings` `201`/`409`, `/prescriptions`), live `ThemeContext` + `SectionBand`, full-app Diwali Festival Mode + 5 animated/draggable SVGs, double-back exit snackbar, dedicated forced booking failure switch + confirming loader + Go back recovery, Onboarding icon cleanup, Booking/Prescription reset controls, Jest verification (`28/28` passing), and documentation. |
| **Total** | | **~11.0 hrs** | Native Android/iOS runtime verification outside Jest/TS/ESLint remains dependent on local device/emulator runs. |
