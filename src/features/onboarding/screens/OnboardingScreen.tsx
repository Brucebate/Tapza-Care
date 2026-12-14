import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ArrowRight } from 'lucide-react-native';
import { useCallback, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  BackHandler,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { PrimaryButton } from '../../../shared/components/PrimaryButton';
import { changeAppLanguage } from '../../../shared/i18n';
import {
  getAppLanguage,
  getPatientName,
  saveOnboardingProfile,
} from '../../../shared/storage/mmkv';
import type {
  AppLanguage,
  RootStackParamList,
} from '../../../shared/types/navigation';
import { normalize, normalizeVertical } from '../../../shared/utils/responsive';
import { Colors, Spacing } from '../../../theme';
import { OnboardingProgress } from '../components/OnboardingProgress';
import { OnboardingSetupContent } from '../components/OnboardingSetupContent';
import { OnboardingWelcomeContent } from '../components/OnboardingWelcomeContent';
import { styles } from './OnboardingScreen.styles';

type Props = NativeStackScreenProps<RootStackParamList, 'Onboarding'>;

/**
 * Single unified, non-scrollable Onboarding screen. Keeps header progress and
 * footer CTA anchored while swapping only the inner content between Step 1 and Step 2.
 */
export function OnboardingScreen({ navigation }: Props) {
  const { t, i18n } = useTranslation();
  const safeAreaInsets = useSafeAreaInsets();

  const [step, setStep] = useState<1 | 2>(1);
  const [selectedLanguage, setSelectedLanguage] = useState<AppLanguage>(() =>
    getAppLanguage(),
  );
  const [patientName, setPatientName] = useState<string>(() =>
    getPatientName(),
  );
  const [showError, setShowError] = useState(false);

  const activeLanguage: AppLanguage =
    i18n.language === 'hi' ? 'hi' : selectedLanguage;

  const goBackToStep1 = useCallback(() => {
    Keyboard.dismiss();
    setStep(1);
  }, []);

  useEffect(() => {
    if (step !== 2) {
      return undefined;
    }

    const subscription = BackHandler.addEventListener(
      'hardwareBackPress',
      () => {
        goBackToStep1();
        return true;
      },
    );

    return () => subscription.remove();
  }, [goBackToStep1, step]);

  const handleSelectLanguage = (language: AppLanguage) => {
    setSelectedLanguage(language);
    changeAppLanguage(language);
  };

  const handleChangeName = (value: string) => {
    setPatientName(value);
    if (showError && value.trim().length > 0) {
      setShowError(false);
    }
  };

  const handlePrimaryPress = () => {
    Keyboard.dismiss();

    if (step === 1) {
      setStep(2);
      return;
    }

    const trimmedName = patientName.trim();
    if (!trimmedName) {
      setShowError(true);
      return;
    }

    saveOnboardingProfile({
      patientName: trimmedName,
      language: activeLanguage,
    });

    navigation.reset({
      index: 0,
      routes: [{ name: 'MainTabs' }],
    });
  };

  return (
    <KeyboardAvoidingView
      style={styles.keyboardContainer}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View
        style={[
          styles.root,
          {
            paddingTop: safeAreaInsets.top + normalizeVertical(Spacing.md),
            paddingBottom:
              safeAreaInsets.bottom + normalizeVertical(Spacing.md),
          },
        ]}
      >
        <OnboardingProgress currentStep={step} />

        <TouchableWithoutFeedback
          onPress={Keyboard.dismiss}
          accessible={false}
        >
          <View style={styles.content}>
            {step === 1 ? (
              <OnboardingWelcomeContent />
            ) : (
              <OnboardingSetupContent
                selectedLanguage={activeLanguage}
                onSelectLanguage={handleSelectLanguage}
                patientName={patientName}
                onChangeName={handleChangeName}
                showError={showError}
                onSubmit={handlePrimaryPress}
              />
            )}

            <View style={styles.footer}>
              <PrimaryButton
                testID={
                  step === 1
                    ? 'onboarding-get-started-btn'
                    : 'onboarding-continue-btn'
                }
                label={
                  step === 1
                    ? t('onboardingWelcome.cta', { lng: 'en' })
                    : t('onboardingSetup.cta')
                }
                onPress={handlePrimaryPress}
                rightIcon={
                  <ArrowRight
                    size={normalize(18)}
                    color={Colors.onPrimary}
                  />
                }
              />
            </View>
          </View>
        </TouchableWithoutFeedback>
      </View>
    </KeyboardAvoidingView>
  );
}
