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

<!-- Add new sections below as you build navigation, storage, screens, and features. -->
