import { Platform, Vibration } from 'react-native';

const ANDROID_DOUBLE_BUZZ_PATTERN = [0, 45, 75, 65];
const IOS_SECOND_PULSE_DELAY_MS = 110;

/**
 * Triggers a crisp double-buzz tactile pattern when a payment or booking
 * confirmation succeeds. Wrapped defensively for unsupported simulators.
 */
export function triggerDoubleBuzzSuccess(): void {
  try {
    if (Platform.OS === 'android') {
      Vibration.vibrate(ANDROID_DOUBLE_BUZZ_PATTERN);
      return;
    }

    Vibration.vibrate();
    setTimeout(() => {
      try {
        Vibration.vibrate();
      } catch {
        // Ignore on devices/simulators without vibration support
      }
    }, IOS_SECOND_PULSE_DELAY_MS);
  } catch {
    // Ignore on devices/simulators without vibration support
  }
}
