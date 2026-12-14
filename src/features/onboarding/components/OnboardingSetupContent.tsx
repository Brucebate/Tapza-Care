import {
  AlertCircle,
  CheckCircle2,
  Sparkles,
  UserRound,
  X,
} from 'lucide-react-native';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, Text, TextInput, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import type { AppLanguage } from '../../../shared/types/navigation';
import { normalize } from '../../../shared/utils/responsive';
import { Colors, Motion } from '../../../theme';
import { styles } from './OnboardingSetupContent.styles';

interface OnboardingSetupContentProps {
  selectedLanguage: AppLanguage;
  onSelectLanguage: (language: AppLanguage) => void;
  patientName: string;
  onChangeName: (name: string) => void;
  showError: boolean;
  onSubmit: () => void;
}

interface LanguageOption {
  code: AppLanguage;
  titleKey:
    | 'onboardingSetup.languages.enTitle'
    | 'onboardingSetup.languages.hiTitle';
  subtitleKey:
    | 'onboardingSetup.languages.enSubtitle'
    | 'onboardingSetup.languages.hiSubtitle';
  badgeKey:
    | 'onboardingSetup.languages.enBadge'
    | 'onboardingSetup.languages.hiBadge';
}

const LANGUAGE_OPTIONS: readonly LanguageOption[] = [
  {
    code: 'en',
    titleKey: 'onboardingSetup.languages.enTitle',
    subtitleKey: 'onboardingSetup.languages.enSubtitle',
    badgeKey: 'onboardingSetup.languages.enBadge',
  },
  {
    code: 'hi',
    titleKey: 'onboardingSetup.languages.hiTitle',
    subtitleKey: 'onboardingSetup.languages.hiSubtitle',
    badgeKey: 'onboardingSetup.languages.hiBadge',
  },
];

/**
 * Step 2 content for the unified Onboarding screen:
 * lets the user switch between English and Hindi live and enter the patient's name.
 */
export function OnboardingSetupContent({
  selectedLanguage,
  onSelectLanguage,
  patientName,
  onChangeName,
  showError,
  onSubmit,
}: OnboardingSetupContentProps) {
  const { t } = useTranslation();
  const [isInputFocused, setIsInputFocused] = useState(false);

  const trimmedName = patientName.trim();

  return (
    <Animated.View entering={FadeIn.duration(Motion.duration.toastEnter)}>
      <View style={styles.header}>
        <Text style={styles.headline}>
          {t('onboardingSetup.titleStart')}
          <Text style={styles.headlineItalic}>
            {t('onboardingSetup.titleItalic')}
          </Text>
        </Text>
        <Text style={styles.subtitle}>{t('onboardingSetup.subtitle')}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionLabel}>
          {t('onboardingSetup.languageLabel')}
        </Text>

        <View style={styles.languageGrid}>
          {LANGUAGE_OPTIONS.map(option => {
            const isSelected = selectedLanguage === option.code;

            return (
              <Pressable
                key={option.code}
                testID={`language-card-${option.code}`}
                accessibilityRole="radio"
                accessibilityState={{ selected: isSelected }}
                onPress={() => onSelectLanguage(option.code)}
                style={({ pressed }) => [
                  styles.languageCard,
                  isSelected && styles.languageCardSelected,
                  pressed && styles.pressedCard,
                ]}
              >
                <View style={styles.languageTopRow}>
                  <View
                    style={[
                      styles.glyphBox,
                      isSelected
                        ? styles.glyphBoxSelected
                        : styles.glyphBoxDefault,
                    ]}
                  >
                    <Text
                      style={[
                        styles.glyphText,
                        isSelected && styles.glyphTextSelected,
                      ]}
                    >
                      {t(option.badgeKey)}
                    </Text>
                  </View>

                  {isSelected ? (
                    <CheckCircle2
                      size={normalize(22)}
                      color={Colors.primary}
                    />
                  ) : null}
                </View>

                <Text style={styles.languageTitle}>{t(option.titleKey)}</Text>
                <Text style={styles.languageSubtitle}>
                  {t(option.subtitleKey)}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionLabel}>
          {t('onboardingSetup.patientNameLabel')}
        </Text>

        <View
          style={[
            styles.inputCard,
            isInputFocused && styles.inputCardFocused,
            showError && styles.inputCardError,
          ]}
        >
          <UserRound
            size={normalize(22)}
            color={
              showError
                ? Colors.error
                : isInputFocused
                  ? Colors.primary
                  : Colors.textSecondary
            }
          />

          <TextInput
            testID="patient-name-input"
            value={patientName}
            onChangeText={onChangeName}
            onFocus={() => setIsInputFocused(true)}
            onBlur={() => setIsInputFocused(false)}
            onSubmitEditing={onSubmit}
            placeholder={t('onboardingSetup.patientNamePlaceholder')}
            placeholderTextColor={Colors.textSecondary}
            autoCapitalize="words"
            autoCorrect={false}
            returnKeyType="done"
            style={styles.textInput}
          />

          {patientName.length > 0 ? (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={t('onboardingSetup.clearNameA11y')}
              onPress={() => onChangeName('')}
              style={styles.clearButton}
            >
              <X size={normalize(18)} color={Colors.textSecondary} />
            </Pressable>
          ) : null}
        </View>

        {showError ? (
          <View style={styles.errorRow}>
            <AlertCircle size={normalize(16)} color={Colors.error} />
            <Text style={styles.errorText}>
              {t('onboardingSetup.patientNameError')}
            </Text>
          </View>
        ) : null}

        {trimmedName.length > 0 ? (
          <View style={styles.previewChip}>
            <Sparkles size={normalize(16)} color={Colors.primary} />
            <Text style={styles.previewText}>
              {t('onboardingSetup.previewGreeting', { name: trimmedName })}
            </Text>
          </View>
        ) : (
          <Text style={styles.helperText}>
            {t('onboardingSetup.helperNote')}
          </Text>
        )}
      </View>
    </Animated.View>
  );
}
