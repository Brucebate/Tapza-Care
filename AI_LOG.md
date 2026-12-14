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
- **Verified:** Pending user run of `npx tsc --noEmit`, `npm run lint`, and `npm test`.

---

## 7. Floating 4-Tab Bottom Navigation (`Home`, `Bookings`, `Prescriptions`, `Profile`)

- **Prompt / Intent:** Add a floating bottom tab bar with 4 tabs (Home, Bookings, Prescriptions, Profile), increased pill border radius (`45`), and healthcare-appropriate Lucide icons.
- **Outcome:**
  - Added `Radii.floatingTab` (`45`) in `src/theme/radii.ts` and `Typography.tabLabel` in `src/theme/typography.ts`.
  - Created custom `FloatingTabBar` (`src/navigation/components/FloatingTabBar.tsx` + `.styles.ts`) with `HouseHeart`, `CalendarClock`, `ClipboardPlus`, and `CircleUserRound` icons, active mint pill highlight (`Colors.surfaceMint`), and localized `en` / `hi` tab labels.
  - Added `src/features/bookings/`, `src/features/prescriptions/`, and `src/features/profile/` (each with separated `*.styles.ts` and `index.ts`), wired `MainTabNavigator` (`@react-navigation/bottom-tabs`) inside `RootNavigator.tsx` (`MainTabs`), and updated `OnboardingScreen.tsx` + `HomeScreen.tsx` + `__tests__/onboarding.test.tsx`.
- **Rejected / Corrected:**
  - **Used a custom `FloatingTabBar` component instead of styling React Navigation's default `tabBarStyle`:** Ensures exact `borderRadius: 45` concentric pill rounding, `>= 44px` touch targets, `adjustsFontSizeToFit` on longer labels like `Prescriptions`, flat `1px` hairline framing without Android elevation haze, and a smoothly sliding Reanimated active pill background (`translateX` using `Motion.duration.headerCollapse` and `Motion.bezier.standard`) across tabs.

