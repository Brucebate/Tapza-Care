# AI Collaboration Log

This log tracks the prompts and architectural decisions that shaped **Tapza Care**, including suggestions that were rejected, corrected, or adjusted during development.

---

## 1. Project Initialization & Dependency Selection

- **Prompt / Intent:** Initialize a bare React Native TypeScript app (`TapzaCare` / `com.tapzacare.app`) and install navigation, gesture/animation primitives, bottom sheet, SVG icons, MMKV storage, gradient, Lottie, and BootSplash.
- **Outcome:**
  - Scaffolded the project in `C:\Tapza-Care` (`react-native` `0.89.0`, `react` `19.3.0`).
  - Installed core dependencies in `package.json`: `@react-navigation/*`, `react-native-screens`, `react-native-safe-area-context`, `react-native-gesture-handler`, `react-native-reanimated`, `react-native-worklets`, `@gorhom/bottom-sheet`, `lucide-react-native`, `react-native-svg`, `react-native-mmkv`, `react-native-nitro-modules`, `react-native-linear-gradient`, `lottie-react-native`, and `react-native-bootsplash`.
- **Rejected / Corrected:**
  - **Rejected Bash-style CLI snippets in Windows PowerShell:** Replaced `\` line continuations, `rsync`, `rm -rf`, and `&&` (unsupported in PowerShell 5.1) with PowerShell-native equivalents (`robocopy ... /E /XC /XN /XO` and `Remove-Item`).
  - **Rejected wrong npm package names (`mmkv`, `lottie`):** Verified on npm that `mmkv` and `lottie` are unrelated packages; switched to `react-native-mmkv` (alongside its `react-native-nitro-modules` peer dependency) and `lottie-react-native`.
  - **Skipped separate "TurboModules" package:** Confirmed in `android/gradle.properties` that `newArchEnabled=true` is already enabled, so TurboModules are built into React Native's New Architecture without an extra package.
- **Verified:** Ran `npm install` to resolve `@react-native/typescript-config` and confirmed `package.json` dependencies.

---

## 2. Native Splash Screen (`react-native-bootsplash`)

- **Prompt / Intent:** Configure a native Android and iOS splash screen using `src/assets/icons/tapza.png` and hide it smoothly once the app mounts.
- **Outcome:**
  - Generated BootSplash assets in `src/assets/bootsplash/`, `android/app/src/main/res/drawable-*/`, and `ios/TapzaCare/` (`BootSplash.storyboard`, `Colors.xcassets`, `Images.xcassets`).
  - Configured Android in `android/app/src/main/AndroidManifest.xml`, `android/app/src/main/res/values/styles.xml`, and `android/app/src/main/java/com/com.tapzacare.app/MainActivity.kt` (using `RNScreensFragmentFactory()` for `react-native-screens` compatibility).
  - Configured iOS in `ios/TapzaCare/SceneDelegate.swift` (`RNBootSplash.initWithStoryboard("BootSplash", rootView: rootView)`).
  - Wired `BootSplash.hide({ fade: true })` in `App.tsx` and added a Jest mock in `jest/setup.js` + `jest.config.js`.
- **Rejected / Corrected:**
  - **Rejected `160dp` logo width:** Reduced `--logo-width` from `160` to `130` after the generator warned that logos above `134x134dp` can be cropped by Android 12+'s splash icon mask.
  - **Rejected pure `#FFFFFF` background:** Inspected `src/assets/icons/tapza.png` corner pixels (`#FDFDFD`) and matched `--background=#FDFDFD` so the icon blends seamlessly without a visible square edge.
  - **Added explicit `darkContentBarsStyle=true` in `styles.xml`:** Prevented light-colored status/navigation bar icons from becoming unreadable against the `#FDFDFD` splash background when the device is in dark mode.
  - **Added `/* eslint-env jest */` to `jest/setup.js`:** Initial mock setup failed `npm run lint` with `no-undef` on `jest`; scoped Jest globals for ESLint cleanly.
- **Verified:** `npx tsc --noEmit`, `npm run lint`, and `npm test` (`__tests__/App.test.tsx`) all passed. *(Native Android/iOS builds pending.)*

---

## 3. Custom Fonts (`Instrument Serif` & `Plus Jakarta Sans`) & Home Screen

- **Prompt / Intent:** Configure the downloaded `Instrument Serif` and `Plus Jakarta Sans` fonts for React Native and add two text lines using both fonts on the Home screen.
- **Outcome:**
  - Flattened the 16 static `.ttf` files into `src/assets/fonts/` and created `react-native.config.js` (`assets: ['./src/assets/fonts/']`).
  - Linked fonts via `npx react-native-asset` into `android/app/src/main/assets/fonts/`, `ios/TapzaCare/Info.plist` (`UIAppFonts`), and `ios/TapzaCare.xcodeproj/project.pbxproj`.
  - Added typed font constants in `src/theme/fonts.ts` (`FontFamily`), created `src/screens/HomeScreen.tsx` rendering two lines (`InstrumentSerif-Regular` headline + `PlusJakartaSans-Medium` subtitle), and wired `HomeScreen` into `App.tsx`.
- **Rejected / Corrected:**
  - **Excluded `VariableFont` files and nested zip folders (`OFL.txt`, `README.txt`):** Kept only the static `.ttf` weights whose filenames match their internal PostScript names 1:1 so `fontFamily` behaves identically on Android and iOS without mixing `fontWeight`.
  - **Removed `backgroundColor` prop on `StatusBar` in `App.tsx`:** React Native `0.89.0` (with edge-to-edge) removed `StatusBarProps.backgroundColor` from TypeScript definitions, caught by `npx tsc --noEmit`.
- **Verified:** `npx tsc --noEmit`, `npm run lint`, and `npm test` (`__tests__/App.test.tsx`) all passed after the final edit. *(Native Android/iOS builds pending.)*

---

## 4. Centralized Design System Theme (`src/theme/`) & Agent Rules

- **Prompt / Intent:** Build a modular `src/theme/` folder from `tapza_care_design_system.md` separating `colors.ts`, `fonts.ts`, `typography.ts`, `spacing.ts`, `radii.ts`, `shadows.ts`, and `motion.ts` so no UI values are hardcoded across the app, and document this rule in `AGENTS.md`.
- **Outcome:**
  - Created `src/theme/colors.ts`, `src/theme/fonts.ts`, `src/theme/typography.ts`, `src/theme/spacing.ts`, `src/theme/radii.ts`, `src/theme/shadows.ts`, `src/theme/motion.ts`, and `src/theme/index.ts`.
  - Refactored `src/screens/HomeScreen.tsx` to consume `Colors`, `Spacing`, and `Typography` tokens with zero hardcoded literals.
  - Updated `AGENTS.md` with the strict zero-hardcoding and design-system token workflow.
- **Rejected / Corrected:**
  - **Rejected referencing unbundled font names (`Instrument Sans`, `Red Hat Mono`) directly in styles:** Mapped `FontRole.body*` to bundled `Plus Jakarta Sans` weights and `FontRole.mono` to platform monospace (`Menlo`/`monospace`) with `tabular-nums` so Android/iOS never silently fall back to system sans-serif, while keeping a single swap point in `src/theme/fonts.ts`.
- **Verified:** `npx tsc --noEmit`, `npm run lint`, and `npm test` passed after the final edit.

---

## 5. Bilingual Onboarding Flow (`en` / `hi`) & MMKV Persistence

- **Prompt / Intent:** Build a 2-screen creative onboarding flow using `src/theme/` (Screen 1: what Tapza Care does; Screen 2: patient name input + English/Hindi language selection) with MMKV persistence and `i18n` localization.
- **Outcome:**
  - Removed `react-native-i18n` and installed `i18next` + `react-i18next`.
  - Extended `src/theme/` (`colors.ts` `Gradients`, `spacing.ts` `Layout`, `typography.ts` `editorialTitle`) with zero hardcoded UI literals.
  - Added typed navigation (`src/types/navigation.ts`), MMKV v4 persistence (`src/storage/mmkv.ts` using `createMMKV`), and English/Hindi translations (`src/i18n/index.ts`, `src/i18n/locales/en.ts`, `src/i18n/locales/hi.ts`).
  - Built `src/components/PrimaryButton.tsx`, `src/components/OnboardingProgress.tsx`, `src/screens/onboarding/OnboardingWelcomeScreen.tsx`, `src/screens/onboarding/OnboardingSetupScreen.tsx`, `src/navigation/RootNavigator.tsx` (moving `BootSplash.hide({ fade: true })` to `NavigationContainer.onReady`), and updated `src/screens/HomeScreen.tsx`, `App.tsx`, `index.js`, and `babel.config.js` (`react-native-worklets/plugin`).
  - Updated `jest.config.js`, `jest/setup.js`, and added `__tests__/onboarding.test.tsx`.
- **Rejected / Corrected:**
  - **Rejected `react-native-i18n@2.0.15`:** Its 2018 `android/build.gradle` lacks `namespace` and uses deprecated `compile` syntax, which breaks Android Gradle Plugin 8+ builds on RN `0.89.0`; replaced with `i18next` + `react-i18next` backed by MMKV.
  - **Removed deprecated `compatibilityJSON: 'v4'` from `i18next.init`:** Caught by `npx tsc --noEmit` on `i18next@^27.2.12`.
  - **Replaced `react-native-reanimated/mock` with a self-contained Jest mock in `jest/setup.js`:** `react-native-reanimated@4.8.1`'s bundled `mock.ts` triggers `JSReanimated.setCSSEventHandler` and throws in Jest; mocked `FadeInDown`, `useSharedValue`, `useAnimatedStyle`, `withTiming`, `lucide-react-native`, `react-native-linear-gradient`, and `react-native-mmkv` cleanly.
- **Verified:** User to run `npx tsc --noEmit; npm run lint; npm test` and `npm run android` locally (`npm test` command execution was declined by user during final Jest mock update).

---

## 6. Feature-Based Architecture, Responsive Utilities & Separated Styles

- **Prompt / Intent:** Refactor `src/` into a feature-based folder structure, add `responsive.ts` under `src/shared/utils/`, extract component/screen styles into dedicated `*.styles.ts` files using `normalize` / `normalizeVertical` / `responsiveText`, and update `AGENTS.md`.
- **Outcome:**
  - Moved onboarding and home UI into `src/features/onboarding/` (`components/`, `screens/`, `index.ts`) and `src/features/home/` (`screens/`, `index.ts`), and shared code into `src/shared/` (`components/`, `i18n/`, `storage/`, `types/`, `utils/`).
  - Added `src/shared/utils/responsive.ts` (and `index.ts`) exporting `normalize`, `normalizeVertical`, `responsiveFont`, `responsiveText`, `wp`, `hp`, `ms`, `isTablet`, `useResponsive`, etc.
  - Separated all `StyleSheet.create(...)` definitions into colocated `*.styles.ts` files combining `src/theme` tokens with responsive scaling and `Math.max(Layout.minTouchTarget, ...)` touch-target guards.
  - Removed legacy `src/components`, `src/screens`, `src/i18n`, `src/storage`, and `src/types` folders and updated `RootNavigator.tsx`, `App.tsx`, `__tests__/onboarding.test.tsx`, and `AGENTS.md`.
- **Rejected / Corrected:**
  - **Replaced `any` in `Dimensions.addEventListener` callback (`({ window }: any)`) with `{ window: ScaledSize }`:** Preserved strict TypeScript rules in `AGENTS.md` without altering scaling behavior.
  - **Guarded scaled touch targets with `Math.max(44, ...)`:** Prevented `normalize(...)` (`0.95x` on `<= 360px` screens) from shrinking interactive controls below the 44pt accessibility minimum.
  - **Removed `Layout` object from `src/theme/spacing.ts`:** Replaced `Layout.*` references with direct base dimensions inside `normalize(...)` / `normalizeVertical(...)` calls and `1` / `1.5` / `2` border widths per user preference.
  - **Unified onboarding into single `OnboardingScreen` (`src/features/onboarding/screens/OnboardingScreen.tsx`):** Replaced two-route stack push with in-screen content component swapping (`OnboardingWelcomeContent` ↔ `OnboardingSetupContent`), removed card `elevation` in `src/theme/shadows.ts` to eliminate Android shadow artifacts, and reserved `heroTextBlock` `minHeight` + concise Hindi copy so cards do not shift vertically on language toggle.
  - **Removed `ScrollView` from `OnboardingScreen`:** Added `Typography.editorialCompact`, tightened hero/card vertical rhythm (`heroHalo` `92`, `featureCard` vertical padding `Spacing.md`), and shortened Step 1 feature descriptions in `en.ts` / `hi.ts` so both onboarding steps fit inside a single non-scrollable viewport in both English and Hindi.
  - **Removed Step 2 header back button and rejected custom `Gesture.Pan()` swipe-back:** Removed the back button from `OnboardingProgress` and dropped the custom horizontal `Gesture.Pan()` wrapper after UX review, keeping Android's `BackHandler` (`hardwareBackPress` / system edge-back) on Step 2 to return cleanly to Step 1.
  - **Enforced English-only on Onboarding Step 1:** Removed the quick Hindi language toggle from `OnboardingProgress` and pinned Step 1 copy (`OnboardingProgress`, `OnboardingWelcomeContent`, and Step 1 CTA) to English (`{ lng: 'en' }`), leaving language selection strictly on Step 2.
- **Verified:** Pending user run of `npx tsc --noEmit`, `npm run lint`, and `npm test` after final assertion cleanup in `__tests__/booking.test.tsx`. Native Android/iOS builds were not run.

---

## 7. Floating 4-Tab Bottom Navigation (`Home`, `Bookings`, `Prescriptions`, `Profile`)

- **Prompt / Intent:** Add a floating bottom tab bar with 4 tabs (Home, Bookings, Prescriptions, Profile), increased pill border radius (`45`), and healthcare-appropriate Lucide icons.
- **Outcome:**
  - Added `Radii.floatingTab` (`45`) in `src/theme/radii.ts` and `Typography.tabLabel` in `src/theme/typography.ts`.
  - Created custom `FloatingTabBar` (`src/navigation/components/FloatingTabBar.tsx` + `.styles.ts`) with `HouseHeart`, `CalendarClock`, `ClipboardPlus`, and `CircleUserRound` icons, active mint pill highlight (`Colors.surfaceMint`), and localized `en` / `hi` tab labels.
  - Added `src/features/bookings/`, `src/features/prescriptions/`, and `src/features/profile/` (each with separated `*.styles.ts` and `index.ts`), wired `MainTabNavigator` (`@react-navigation/bottom-tabs`) inside `RootNavigator.tsx` (`MainTabs`), and updated `OnboardingScreen.tsx` + `HomeScreen.tsx` + `__tests__/onboarding.test.tsx`.
- **Rejected / Corrected:**
  - **Used a custom `FloatingTabBar` component instead of styling React Navigation's default `tabBarStyle`:** Ensures exact `borderRadius: 45` concentric pill rounding, `>= 44px` touch targets, `adjustsFontSizeToFit` on longer labels like `Prescriptions`, flat `1px` hairline framing without Android elevation haze, and a smoothly sliding Reanimated active pill background (`translateX` using `Motion.duration.headerCollapse` and `Motion.bezier.standard`) across tabs.
  - **Refreshed `i18next` resource bundles on HMR in `src/shared/i18n/index.ts`:** Added `addResourceBundle` when `i18n.isInitialized` is already true so newly added keys (`tabs.*`, etc.) update immediately during Fast Refresh.
- **Verified:** Pending user run of `npx tsc --noEmit`, `npm run lint`, and `npm test` after final assertion cleanup in `__tests__/booking.test.tsx`. Native Android/iOS builds were not run.

---

## 8. Zepto-Inspired Tapza Care Home Screen UI

- **Prompt / Intent:** Build the full Home screen UI matching the provided layout/design specification (parallax teal hero header, overlapping Family Wellness bento grid, healthcare category filter strip, Senior Care promo banner, Quick Actions row, and Available Doctors carousel) while preserving zero-hardcoding `src/theme` tokens, responsive scaling, and bilingual support.
- **Outcome:**
  - Extended `src/theme/colors.ts` (`Gradients.heroHeader`, `Gradients.wellnessSection`, translucent overlay tokens) and `src/theme/typography.ts` (`heroSubheading`, `cardTitleCompact`, `actionLabel`, `buttonSm`), plus bilingual English/Hindi copy in `en.ts` and `hi.ts`.
  - Built 6 modular components with separated `*.styles.ts` files under `src/features/home/components/`: `HomeHeroHeader`, `StickySearchHeader`, `FamilyWellnessSection`, `HomeCategoriesStrip`, `SeniorCarePromo`, `QuickActionsSection`, and `AvailableDoctorsSection`.
  - Assembled `src/features/home/screens/HomeScreen.tsx` using `Animated.ScrollView` (`useAnimatedScrollHandler` + `interpolate` parallax on the hero backdrop/copy/top bar) paired with `StickySearchHeader`, which glides from inside the hero slot to dock fixed below the status bar with a fading `#075E66` backdrop on scroll, and updated `jest/setup.js` + `__tests__/onboarding.test.tsx`.
- **Rejected / Corrected:**
  - **Rejected absolute positioning & hardcoded `390px` widths from raw Figma/CSS export:** Converted all sections to responsive Flexbox + `normalize()` / `normalizeVertical()` / `responsiveText()` layout so cards adapt cleanly across phone and tablet widths without clipping.
  - **Replaced `Instrument Sans` references in exported CSS with `Typography` (`FontRole`) presets:** Kept all text rendering on bundled `Plus Jakarta Sans` weights to avoid Android font fallback.
- **Verified:** Pending user run of `npx tsc --noEmit`, `npm run lint`, and `npm test` after final assertion cleanup in `__tests__/booking.test.tsx`. Native Android/iOS builds were not run.

---

## 9. Interactive Offer Strip, Category Chips (`Consult`, `Lab tests`, `Pharmacy`, `Vaccine`), Quick Actions & Bottom Sheets

- **Prompt / Intent:** Add an offer strip below the Senior Care Plan banner, update category chips to `Consult`, `Lab tests`, `Pharmacy`, `Vaccine`, update quick actions to `Book`, `Prescriptions`, `Reminders`, `Family`, and wire real interactive MMKV + `@gorhom/bottom-sheet` flows for every control.
- **Outcome:**
  - Added typed MMKV care-data storage (`src/shared/storage/careData.ts`) for bookings, reminders, family members, prescriptions, and `TAPZA20` promo discounts, plus `setPatientName` in `src/shared/storage/mmkv.ts`.
  - Built `OfferStripBanner`, `CategoryServicesSection`, `QuickBookingSheet`, `RemindersSheet`, and `FamilySheet` (with shared `HomeSheets.styles.ts`), updated `HomeCategoriesStrip` and `QuickActionsSection`, and wrapped `App.tsx` in `BottomSheetModalProvider`.
  - Connected `BookingsScreen.tsx` and `PrescriptionsScreen.tsx` to live MMKV records with create/cancel/remove controls, added Instrument Serif hero greeting (`Typography.heroGreeting`), and updated `jest/setup.js` + `__tests__/onboarding.test.tsx`.
- **Rejected / Corrected:**
  - **Used `BottomSheetModal` + `BottomSheetModalProvider` in `App.tsx` instead of local `<BottomSheet>` inside tab screens:** Ensures sheets render above the absolute-positioned `FloatingTabBar` without clipping or touch overlap.
  - **Removed full-screen `StyleSheet.absoluteFillObject` wrapper from `StickySearchHeader`:** Prevented Android Fabric view flattening from hiding the sticky search bar and passed explicit `useAnimatedStyle` dependency arrays (`[collapseDistance]`).
  - **Replaced `enableDynamicSizing` + nested `BottomSheetScrollView` inside `BottomSheetView` with explicit `snapPoints` (`['65%', '90%']` / `['58%', '85%']`) and direct `BottomSheetScrollView`:** Fixed `RemindersSheet`, `FamilySheet`, and the add-prescription sheet not expanding fully or obscuring inputs behind the keyboard.
- **Verified:** Pending user run of `npx tsc --noEmit`, `npm run lint`, and `npm test` after final assertion cleanup in `__tests__/booking.test.tsx`. Native Android/iOS builds were not run.

---

## 10. Doctors Directory (10 Specialists + Search), Carousel Portraits & Sheet Cleanup

- **Prompt / Intent:** Remove `FamilySheet` (make Family quick action a no-op), remove bottom-sheet triggers from `FamilyWellnessSection` cards, add royalty-free doctor portraits with 3 doctors in the Home carousel, and navigate `See all` to a dedicated `DoctorsScreen` with a searchable 10-doctor list.
- **Outcome:**
  - Generated 5 studio doctor portrait images in `src/assets/images/doctors/` (`doctor_1.jpg`–`doctor_5.jpg`) and created `src/features/doctors/` (`data/doctors.ts` with 10 localized Indian specialists, `screens/DoctorsScreen.tsx` + `.styles.ts` with live search bar and `Book` integration, `index.ts`).
  - Updated `AvailableDoctorsSection.tsx` (+ `.styles.ts`) to display 3 doctors with circular portrait images and navigate `See all` to `Doctors` in `RootNavigator.tsx`.
  - Removed `FamilySheet.tsx`, disabled `Family` quick action sheet in `HomeScreen.tsx`, and made `FamilyWellnessSection` cards non-interactive (no bottom sheet on tap).
- **Rejected / Corrected:**
  - **Generated bundled local portrait assets instead of external placeholder image URLs:** Prevents broken/slow avatars on offline Android emulators while keeping circular portraits crisp across all 10 doctor cards.
  - **Updated doctor card copy to `Next slot:` and redesigned `OfferStripBanner` as a slim borderless bank-coupon carousel:** Added `Colors.surfaceOffer` / `Colors.surfaceOfferApplied` and `Typography.ticketTitle` / `Typography.ticketSubtitle` tokens, removed card and notch borders, tightened height (`minHeight: 58`), and built lightweight `react-native-svg` Kotak, HDFC, and ICICI bank emblems in `src/assets/svg/BankLogoIcons.tsx` (replacing bundled `.jpg` bank assets).
  - **Removed side icons beside the Family Wellness title and replaced Lucide icons in bento & Quick Actions cards with multi-tone `react-native-svg` artwork:** Centralized all SVG logos and illustrations under `src/assets/svg/` (`BankLogoIcons.tsx`, `FamilyWellnessIcons.tsx`, `QuickActionIcons.tsx`, `index.ts`) backed by `IconPalette` in `src/theme/colors.ts`, and mocked `react-native-svg` in `jest/setup.js`.
  - **Added dummy patient address line below greeting in `HomeHeroHeader`:** Added `home.dummyAddress` to `en.ts`/`hi.ts`, placed `MapPin` + address inside `greetingBlock`, and synchronized `TOP_BAR_HEIGHT` in `HomeHeroHeader.styles.ts` so `StickySearchHeader` aligns cleanly over `searchSlotSpacer`.
  - **Added UI-thread viewport entrance animations across Home sections:** Added `Motion.duration.sectionReveal` and `Motion.reveal` tokens in `src/theme/motion.ts`, created `src/shared/components/ViewportReveal.tsx` using Reanimated `useAnimatedReaction` + `scrollY`/`viewportHeight` (with `useAnimatedReaction` mocked in `jest/setup.js`), and wrapped Home bands below `HomeHeroHeader` in `HomeScreen.tsx`.
  - **Fixed Reanimated native dependency-array warnings in `StickySearchHeader` and `HomeHeroHeader`:** Moved `collapseDistance` into a `SharedValue` synced via `useEffect` and removed `[collapseDistance]` dependency arrays from `useAnimatedStyle` calls.
- **Verified:** Pending user run of `npx tsc --noEmit`, `npm run lint`, and `npm test` after final assertion cleanup in `__tests__/booking.test.tsx`. Native Android/iOS builds were not run.

---

---

## 11. Doctor Visit Navigation & Gesture-Driven Optimistic Booking Flow

- **Prompt / Intent:** Make clicking the **Doctor Visit** card open `DoctorsScreen`, and build the full gesture-driven booking flow: pick a date and slot inside the bottom sheet (showing loading, empty, and error states), confirm instantly via optimistic update with mock server reconciliation, and play the bundled success/failure Lottie animations.
- **Outcome:**
  - Wired `FamilyWellnessSection` (`bento-doctor-visit-btn`) to `DoctorsScreen` via `HomeScreen.tsx`, and updated `RootStackParamList` (`MainTabs`) so `DoctorsScreen` navigates cleanly to `Bookings` on **View bookings**.
  - Added `src/features/bookings/services/bookingApi.ts` + extended `CareBooking` and pub/sub (`subscribeBookings`, `addOptimisticBooking`, `updateBookingStatus`) in `src/shared/storage/careData.ts`.
  - Upgraded `QuickBookingSheet.tsx` (+ `HomeSheets.styles.ts`) with `@gorhom/bottom-sheet` snap points (`['90%']`, `enableOverDrag={false}`), gesture-handler horizontal 10-doctor carousel (`ScrollView` from `react-native-gesture-handler` with `nestedScrollEnabled` so all 10 doctors scroll smoothly inside the bottom sheet) when opened from **Book a visit**, per-doctor availability dates & time slots in `bookingApi.ts`, slot `loading` skeleton, `empty` + jump-to-next-day CTA, `error` with `Failed.json` Lottie + retry CTA, and `0 ms` optimistic confirmation view playing `successpayment.json` Lottie while reconciling (`pending_sync` → `confirmed` or `sync_failed`).
  - Upgraded `BookingsScreen.tsx` (+ `.styles.ts`) with pull-to-refresh loading, empty state, live status pills, and failed-sync retry actions; added `CancelBookingModal.tsx` (Reanimated confirmation popup on cancel) + animated 3–4 business days refund snackbar; updated `AvailableDoctorsSection` and `DoctorsScreen` via shared `useBookings` hook so booked doctors update optimistically; locked `QuickBookingSheet` to `['74%']` (`enableOverDrag={false}`); wired bundled `src/assets/lottie/stealdeal.json` into the Family Wellness **Steal Deals** card; localized EN/HI keys; mocked `lottie-react-native` & `react-native-safe-area-context` in `jest/setup.js`; added `__tests__/booking.test.tsx`.
- **Rejected / Corrected:**
  - **Reused bundled `successpayment.json` and `Failed.json` from `src/assets/lottie/` instead of hand-coding custom Lottie JSON:** Guarantees exact visual match to provided brand animations and offline playback.
  - **Pub/sub (`subscribeBookings`) alongside MMKV persistence:** Keeps `QuickBookingSheet` and `BookingsScreen` synchronized immediately when background mock reconciliation settles without polling or extra state libraries.
- **Verified:** Pending user run of `npx tsc --noEmit`, `npm run lint`, and `npm test` after final assertion cleanup in `__tests__/booking.test.tsx`. Native Android/iOS builds were not run.

---

---

## 12. Prescriptions List & Morning / Afternoon / Night Dose Schedule

- **Prompt / Intent:** Upgrade Prescriptions & Reminders so users can view a list of prescriptions, open any prescription to see its medicines grouped into a **Morning / Afternoon / Night** schedule, and mark doses as taken.
- **Outcome:**
  - Extended `SavedPrescription` with `PrescribedMedicine[]` and `MedicineDose[]` (`morning` / `afternoon` / `night`, `takenToday`, `takenAtLabel`), seeded 3 realistic default prescriptions (`Hypertension & Lipid Control`, `Seasonal Viral & Fever Care`, `Bone & Vitamin D Support`), and added `subscribePrescriptions`, `togglePrescriptionDose`, and adherence helpers in `src/shared/storage/careData.ts`.
  - Built `src/features/prescriptions/screens/PrescriptionDetailScreen.tsx` (+ `.styles.ts`), exported from `src/features/prescriptions/index.ts`, and registered `PrescriptionDetail` in `RootNavigator.tsx` & `src/shared/types/navigation.ts`.
  - Upgraded `PrescriptionsScreen.tsx` (+ `.styles.ts`) with a daily dose adherence progress card, clickable prescription cards showing slot tags & adherence pills, and Morning/Afternoon/Night timing selector chips in the **Add prescription** sheet.
  - Synced `RemindersSheet.tsx` with active prescription doses via `subscribePrescriptions` + `togglePrescriptionDose` alongside quick custom reminders, localized EN/HI copy, and added `__tests__/prescriptions.test.tsx`.
- **Rejected / Corrected:**
  - **Dedicated `PrescriptionDetailScreen` stack screen + `NavigationContext` fallback in `PrescriptionsScreen`:** Gives Morning / Afternoon / Night timelines roomy touch targets (`>= 44×44`) while keeping standalone unit tests (`<PrescriptionsScreen />`) working cleanly without wrapping in a navigator.
- **Verified:** Pending user run of `npx tsc --noEmit`, `npm run lint`, and `npm test`. Native Android/iOS builds were not run.

---

---

## 13. Resilience, Mock Network Switches, Config Cache & Shape-Matched Skeletons

- **Prompt / Intent:** Implement mock switches for latency and failure, keep the app usable during slow networks, failed config fetches, and empty lists, cache the last good `/config` in MMKV, and build shape-matched skeleton loaders.
- **Outcome:**
  - Created `src/shared/services/mockNetworkConfig.ts` (`latencyMode: 'normal' | 'slow'`, `failFetch`, `emptyDoctors` persisted in MMKV with pub/sub) and wired it into `configService.ts` (`fetchHomeConfig`, `getCachedHomeConfig`, `DEFAULT_HOME_CONFIG`), `doctorsApi.ts` (`fetchDoctors`), `bookingApi.ts`, and `BookingsScreen.tsx` refresh delay.
  - Built Reanimated pulsing `src/shared/components/SkeletonBox.tsx` (`Motion.duration.skeletonPulse`) and shape-matched skeletons: `HomeSkeleton.tsx` (Hero + Bento + Categories + Doctors), `DoctorsSkeleton.tsx`, horizontal doctor card skeletons in `AvailableDoctorsSection.tsx`, slot pill skeletons in `QuickBookingSheet.tsx`, and booking card skeletons in `BookingsScreen.tsx`.
  - Updated `HomeScreen.tsx`, `DoctorsScreen.tsx`, and `QuickBookingSheet.tsx` (10-doctor carousel via `fetchDoctors`) to render cached config / fallback defaults + non-blocking Retry banners or `Failed.json` error cards on failure, helpful empty-list states leaving navigation and other features usable, and interactive Mock Network & Resilience controls inside `ProfileScreen.tsx` using custom Reanimated `AnimatedToggleSwitch` pill tiles.
  - Added EN/HI strings, mocked `withRepeat` in `jest/setup.js`, and added `__tests__/resilience.test.tsx`.
- **Rejected / Corrected:**
  - **Mounted `HomeSkeleton` only when `homeConfig === null` (cold start or after Clear Cache):** Returning users immediately see their cached MMKV layout while background `/config` refreshes, avoiding unnecessary flicker on normal launches.
- **Verified:** Pending user run of `npx tsc --noEmit`, `npm run lint`, and `npm test`. Native Android/iOS builds were not run.

---

---

## 14. Double-Buzz Haptic Feedback on Confirmed Booking / Payment

- **Prompt / Intent:** Add double-buzz haptic feedback when a booking/payment succeeds, using React Native's built-in `Vibration` + Android `VIBRATE` permission, firing once on `confirmed` reconciliation.
- **Outcome:**
  - Added `<uses-permission android:name="android.permission.VIBRATE" />` to `android/app/src/main/AndroidManifest.xml`.
  - Created `src/shared/utils/haptics.ts` (`triggerDoubleBuzzSuccess`) using `[0, 45, 75, 65]` double-buzz rhythm on Android and two 110ms-spaced `Vibration.vibrate()` pulses on iOS.
  - Wired `QuickBookingSheet.tsx` with `buzzedBookingIdRef` so double-buzz triggers once when `confirmedBooking.status` reaches `'confirmed'` (and after successful **Retry sync**, never on `sync_failed`), and added a `Vibration.vibrate` spy assertion in `__tests__/booking.test.tsx`.
- **Rejected / Corrected:**
  - **Built-in `Vibration` instead of installing `react-native-haptic-feedback`:** Avoids extra native pod/package overhead while delivering a crisp double-buzz cadence across Android and iOS.
- **Verified:** Pending user run of `npx tsc --noEmit`, `npm run lint`, `npm test`, and `npm run android` rebuild for the `VIBRATE` manifest permission.

---

---

## 15. Canonical Mock Backend Contract & Server-Driven LayoutConfig

- **Prompt / Intent:** Align the mock backend and client architecture to the canonical REST endpoint contract (`GET /config`, `GET /doctors`, `GET /slots?doctorId=&date=YYYY-MM-DD`, `POST /bookings` returning `201` / `409` if slot taken, `GET /prescriptions`) and canonical shapes (`LayoutConfig`, `Doctor`, `Slot`, `Prescription`) with Hyderabad clinic & ₹ content, festival theme support, section band backgrounds (`color`, `gradient`, `image`), and safe skipping of unrecognized `section.type` values.
- **Outcome:**
  - Added canonical API interfaces & `MockHttpError` in `src/shared/types/api.ts`, realistic Indian clinical data (`MOCK_DOCTORS`, `MOCK_PRESCRIPTIONS`, `NORMAL_LAYOUT_CONFIG`, `FESTIVAL_LAYOUT_CONFIG`) in `src/shared/services/mockData.ts`, and unified `mockRequest(method, url, body?)` router in `src/shared/services/mockBackend.ts` with MMKV-backed slot reservations (`201` on book, `409 SLOT_ALREADY_TAKEN` on duplicate `{ doctorId, slotId }`, released via `releaseServerSlot` on cancel).
  - Created `src/theme/ThemeContext.tsx` (`ThemeProvider`, `useAppTheme`) wrapping `RootNavigator` in `App.tsx`, and upgraded `configService.ts` (`GET /config` cached in MMKV), `FloatingTabBar.tsx` (tab order, labels, icons & active theme colors from `LayoutConfig.tabs`), `SectionBand.tsx` + `FestivalBanner.tsx` + `HomeScreen.tsx` (rendering `color`/`gradient`/`image` bands and safely skipping unknown `experimental_telemetry_widget` sections).
  - Wired `doctorsApi.ts` (`GET /doctors`), `bookingApi.ts` (`GET /slots` + `POST /bookings` `201`/`409`), `QuickBookingSheet.tsx` (`409` slot-conflict prompt + "Pick another slot"), `BookingsScreen.tsx` (`releaseServerSlot` on cancel), `prescriptionsApi.ts` + `PrescriptionsScreen.tsx` (`GET /prescriptions` merged while preserving local `takenToday` adherence), and added a **Festival theme (/config)** toggle in `ProfileScreen.tsx`.
  - Added `__tests__/mockBackend.test.tsx` covering all 5 endpoints, `409` slot conflicts, `FestivalBanner`, unknown section skipping, and prescription dose preservation.
- **Rejected / Corrected:**
  - **Mapped canonical server `LayoutConfig`, `Doctor`, `Slot`, and `Prescription` types to localized UI view models (`DoctorProfile`, `SavedPrescription`, `HomeConfig`) at the API boundary:** Satisfies exact REST shapes without dropping EN/HI bilingual labels, bundled avatars, or MMKV daily dose tracking.
- **Verified:** Ran `npx tsc --noEmit`, `npm run lint`, and `npm test` after the final code edit — all passed (0 TypeScript errors, 0 ESLint errors, 6/6 Jest suites and 23/23 tests passing). Native Android/iOS builds were not run.

---

---

## 16. Diwali Festival Theme & Bespoke Diwali SVG Experience

- **Prompt / Intent:** Upgrade Festival Mode across the entire Home screen with rich Diwali SVG vector artwork, festive marigold-bronze-cream theming across every section band and card, and replacing "Good Morning / Afternoon / Evening" with "Happy Diwali, \<Name\>" when Festival Mode is enabled.
- **Outcome:**
  - Extended `Palette`, `Gradients`, `IconPalette`, and `getThemeColors` in `src/theme/colors.ts` plus `ThemeContext.tsx` (`isFestival`, `heroGradient`, `wellnessGradient`) so every Home surface, border, gradient, and button shifts cohesively in Festival Mode.
  - Created custom Diwali SVG components in `src/assets/svg/DiwaliFestivalIcons.tsx` (`DiyaSvgIcon`, `ToranGarlandSvg`, `RangoliMandalaSvg`, `FestiveLanternSvg`, `FestiveSparkleSvg`) exported via `src/assets/svg/index.ts`.
  - Updated `mockData.ts` (`FESTIVAL_LAYOUT_CONFIG`), `en.ts` / `hi.ts` (`greetingDiwali`, `festivalHeroBadge`), `HomeHeroHeader.tsx` (Toran drape, Rangoli watermark, Lantern accent, Diya lamp replacing Sun, `"Happy Diwali, "` greeting), `StickySearchHeader.tsx`, `FestivalBanner.tsx`, `FamilyWellnessSection.tsx`, `HomeCategoriesStrip.tsx`, `CategoryServicesSection.tsx`, `SeniorCarePromo.tsx`, `OfferStripBanner.tsx`, `QuickActionsSection.tsx`, and `AvailableDoctorsSection.tsx`.
  - Extended Diwali Festival Mode across `PrimaryButton.tsx` (`festivalPrimaryAction` gradient) and the remaining tabs/detail screens: `BookingsScreen.tsx` (`bookings-diya-icon`, festive background/borders/refresh tint/snackbar), `PrescriptionsScreen.tsx` & `PrescriptionDetailScreen.tsx` (`prescriptions-diya-icon`, `FestiveSparkleSvg`, festive adherence banner/slot tags/schedule pills), and `ProfileScreen.tsx` (`profile-diya-icon`, warm cards, themed action tiles and toggles).
  - Animated all 5 Diwali SVG components in `src/assets/svg/DiwaliFestivalIcons.tsx` (+ `.styles.ts`) with UI-thread Reanimated loops driven by `Motion.festive` tokens (`DiyaSvgIcon` flickering flame & halo over stationary clay bowl, `ToranGarlandSvg` gentle breeze sway, `RangoliMandalaSvg` slow continuous lotus rotation, `FestiveSparkleSvg` twinkle pulse, and `FestiveLanternSvg` pendulum swing + `Gesture.Pan` drag-and-spring-back physics on Hero & SeniorCarePromo).
  - Expanded `__tests__/mockBackend.test.tsx` to verify Diwali Festival rendering across Home, Bookings, Prescriptions, and Profile as well as Normal Day fallback.
- **Rejected / Corrected:**
  - **Custom `react-native-svg` vector components over large festive PNGs:** Keeps APK/IPA size small, renders sharp at any DPI, and pulls colors straight from `IconPalette`.
- **Verified:** Ran `npx tsc --noEmit`, `npm run lint`, and `npm test` after the final code edit — all passed (0 TypeScript errors, 0 ESLint errors or warnings, 6/6 Jest suites and 25/25 tests passing). Native Android/iOS builds were not run.

---

---

## 17. Double-Back Swipe Exit Snackbar on Home Screen

- **Prompt / Intent:** Show a floating snackbar (`"Tap back again to exit"`) when the user swipes/presses back from the Home screen, and exit only on a second back gesture within the confirmation window.
- **Outcome:**
  - Added `Motion.duration.exitPromptWindow` (`2200` ms) to `src/theme/motion.ts` and `home.exitPrompt` copy in `en.ts` & `hi.ts`.
  - Created `src/features/home/hooks/useDoubleBackExit.ts` wrapping `BackHandler.addEventListener('hardwareBackPress', ...)` while `HomeScreen` is focused, intercepting the first back press to display the snackbar and invoking `BackHandler.exitApp()` on a second back press inside the 2.2s window.
  - Added the Reanimated floating pill snackbar (`testID="home-exit-snackbar"`) above the floating bottom tab bar in `HomeScreen.tsx` & `HomeScreen.styles.ts`, styled with `themeColors.primaryDark` / `themeColors.secondary` so it matches both Normal Day and Diwali Festival themes.
  - Added an automated test in `__tests__/mockBackend.test.tsx` verifying first-press interception + snackbar display, 2.2s auto-dismiss, and second-press exit.
- **Rejected / Corrected:**
  - **Focused-only `BackHandler` listener inside `HomeScreen` (`useIsFocused`):** Avoids hijacking back navigation on inner tabs or stack screens (`Doctors`, `PrescriptionDetail`).
- **Verified:** Ran `npx tsc --noEmit`, `npm run lint`, and `npm test` after the final code edit — all passed (0 TypeScript errors, 0 ESLint errors or warnings, 6/6 Jest suites and 27/27 tests passing). Native Android/iOS builds were not run.

---

## 18. Forced Booking Sync Failure Switch (Profile & Booking Flow)

- **Prompt / Intent:** Add an accessible switch to force booking confirmation failure inside the booking flow without blocking doctor/slot loading so failure and retry recovery can be tested directly.
- **Outcome:**
  - Added `failBookingSync` (`setFailBookingSync`, `shouldSimulateBookingFailure()`) in `src/shared/services/mockNetworkConfig.ts`, persisted in MMKV and reset by `resetMockNetworkConfig()`.
  - Updated `mockBackend.ts` (`POST /bookings`) and `bookingApi.ts` (`submitBookingOptimistic`, `retryBookingSync`) to fail when `shouldSimulateBookingFailure()` is active, while keeping `GET /config`, `GET /doctors`, and `GET /slots` working normally.
  - Added the **"Force booking sync failure"** `AnimatedToggleSwitch` in `ProfileScreen.tsx` (`sim-fail-booking-switch`), and updated `QuickBookingSheet.tsx` with three clean states: a `pending_sync` confirming loader hero (`booking-pending-view` with `ActivityIndicator` so `"Booking confirmed!"` never flashes prematurely), `confirmed` (`SUCCESS_LOTTIE` + `"Booking confirmed!"` + **View bookings** / **Done** + double-buzz), and `sync_failed` (`FAILED_LOTTIE` + red **"Booking failed"** `booking-failed-view` + **Retry sync** / **Pick another slot** and **Go back** instead of **View bookings** / **Done**), plus EN/HI localization and updated tests in `__tests__/booking.test.tsx`.
- **Rejected / Corrected:**
  - **Dedicated `failBookingSync` switch in `ProfileScreen.tsx` + loader hero during `pending_sync`:** Reusing `failFetch` blocked `/doctors` and `/slots`, and rendering `SUCCESS_LOTTIE` / `"Booking confirmed!"` while `pending_sync` caused a brief success flash right before transitioning to `Booking failed`. Showing a neutral confirming loader prevents false success feedback.
- **Verified:** Ran `npx tsc --noEmit`, `npm run lint`, and `npm test` after the final code edit — all passed (0 TypeScript errors, 0 ESLint errors or warnings, 6/6 Jest suites and 27/27 tests passing). Native Android/iOS builds were not run.

---

---

## 19. Onboarding Step 1 Icon Cleanup & Reset Bookings / Prescriptions Controls

- **Prompt / Intent:** Remove the background wrapper card/halo around the Tapza logo on Onboarding Step 1, and add controls to delete bookings and reset added prescriptions back to clean initial state.
- **Outcome:**
  - Updated `OnboardingWelcomeContent.tsx` and `OnboardingWelcomeContent.styles.ts` to remove `LinearGradient` (`heroHalo`) and `View` (`heroLogoCard`) wrapper backgrounds/borders so `tapza.png` renders cleanly without box/halo chrome.
  - Added `clearAllBookings()` and `resetPrescriptionsToDefault()` in `src/shared/storage/careData.ts`.
  - Updated `BookingsScreen.tsx` to render a direct **Delete** button (`delete-failed-booking-*`) on `sync_failed` bookings without triggering the refund popup, and added **Delete bookings** (`sim-clear-bookings-btn`) and **Reset prescriptions** (`sim-reset-rx-btn`) recovery controls inside `ProfileScreen.tsx` (+ EN/HI copy in `en.ts` & `hi.ts` and unit tests in `__tests__/booking.test.tsx`).
- **Rejected / Corrected:**
  - **Direct Delete button on `sync_failed` bookings + Profile 1-tap reset buttons instead of deleting via refund cancellation:** Failed bookings were never confirmed/charged, so showing a refund snackbar would be misleading; Profile recovery buttons restore clean demo state without wiping onboarding or theme switches.
- **Verified:** Ran `npx tsc --noEmit`, `npm run lint`, and `npm test` after the final code edit — all passed (0 TypeScript errors, 0 ESLint errors or warnings, 6/6 Jest suites and 28/28 tests passing). Native Android/iOS builds were not run.





