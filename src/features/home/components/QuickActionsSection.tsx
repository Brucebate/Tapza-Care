import type { ComponentType } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, Text, View } from 'react-native';
import {
  type QuickActionSvgProps,
  QuickBookSvgIcon,
  QuickFamilySvgIcon,
  QuickPrescriptionsSvgIcon,
  QuickRemindersSvgIcon,
} from '../../../assets/svg';
import { normalize } from '../../../shared/utils/responsive';
import { IconPalette, useAppTheme } from '../../../theme';
import { styles } from './QuickActionsSection.styles';

export type QuickActionId = 'book' | 'prescriptions' | 'reminders' | 'family';

interface QuickActionItem {
  id: QuickActionId;
  labelKey:
    | 'home.quickActions.book'
    | 'home.quickActions.prescriptions'
    | 'home.quickActions.reminders'
    | 'home.quickActions.family';
  iconBg: string;
  SvgIcon: ComponentType<QuickActionSvgProps>;
}

const QUICK_ACTIONS: readonly QuickActionItem[] = [
  {
    id: 'book',
    labelKey: 'home.quickActions.book',
    iconBg: IconPalette.scopeBg,
    SvgIcon: QuickBookSvgIcon,
  },
  {
    id: 'prescriptions',
    labelKey: 'home.quickActions.prescriptions',
    iconBg: IconPalette.pillBg,
    SvgIcon: QuickPrescriptionsSvgIcon,
  },
  {
    id: 'reminders',
    labelKey: 'home.quickActions.reminders',
    iconBg: IconPalette.dealBg,
    SvgIcon: QuickRemindersSvgIcon,
  },
  {
    id: 'family',
    labelKey: 'home.quickActions.family',
    iconBg: IconPalette.vaccineBg,
    SvgIcon: QuickFamilySvgIcon,
  },
];

interface QuickActionsSectionProps {
  onPressAction: (action: QuickActionId) => void;
}

/**
 * 4-column Quick Actions row: Book, Prescriptions, Reminders, Family.
 */
export function QuickActionsSection({
  onPressAction,
}: QuickActionsSectionProps) {
  const { t } = useTranslation();
  const { isFestival, themeColors } = useAppTheme();

  return (
    <View
      style={[
        styles.section,
        {
          backgroundColor: themeColors.background,
          borderBottomColor: themeColors.border,
        },
      ]}
    >
      <Text style={styles.heading}>{t('home.quickActionsTitle')}</Text>

      <View style={styles.row}>
        {QUICK_ACTIONS.map(action => {
          const SvgIconComponent = action.SvgIcon;
          return (
            <Pressable
              key={action.id}
              testID={`quick-action-${action.id}`}
              accessibilityRole="button"
              onPress={() => onPressAction(action.id)}
              style={({ pressed }) => [
                styles.actionCard,
                { borderColor: themeColors.border },
                pressed && styles.pressed,
              ]}
            >
              <View
                style={[
                  styles.iconCircle,
                  {
                    backgroundColor: isFestival
                      ? themeColors.surfaceMint
                      : action.iconBg,
                  },
                ]}
              >
                <SvgIconComponent size={normalize(26)} />
              </View>
              <Text
                numberOfLines={1}
                adjustsFontSizeToFit
                minimumFontScale={0.85}
                style={styles.label}
              >
                {t(action.labelKey)}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}
