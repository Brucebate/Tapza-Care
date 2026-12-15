import { useEffect, useRef, useState } from 'react';
import { BackHandler } from 'react-native';
import { Motion } from '../../../theme';

/**
 * Handles double-back / predictive-swipe-back confirmation on the Home screen:
 * first back press shows an exit snackbar; a second press within `exitPromptWindow`
 * exits the app cleanly.
 */
export function useDoubleBackExit(isEnabled: boolean) {
  const [showExitSnackbar, setShowExitSnackbar] = useState(false);
  const exitPendingRef = useRef(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const clearPendingTimer = () => {
      if (timerRef.current !== null) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };

    if (!isEnabled) {
      clearPendingTimer();
      exitPendingRef.current = false;
      setShowExitSnackbar(false);
      return;
    }

    const subscription = BackHandler.addEventListener(
      'hardwareBackPress',
      () => {
        if (exitPendingRef.current) {
          clearPendingTimer();
          exitPendingRef.current = false;
          setShowExitSnackbar(false);
          BackHandler.exitApp();
          return true;
        }

        exitPendingRef.current = true;
        setShowExitSnackbar(true);
        clearPendingTimer();
        timerRef.current = setTimeout(() => {
          exitPendingRef.current = false;
          setShowExitSnackbar(false);
          timerRef.current = null;
        }, Motion.duration.exitPromptWindow);

        return true;
      },
    );

    return () => {
      subscription.remove();
      clearPendingTimer();
      exitPendingRef.current = false;
    };
  }, [isEnabled]);

  return { showExitSnackbar };
}
