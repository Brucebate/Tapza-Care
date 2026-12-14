import Svg, {
  Circle,
  Defs,
  LinearGradient,
  Path,
  Rect,
  Stop,
} from 'react-native-svg';
import { IconPalette } from '../../theme';

export interface QuickActionSvgProps {
  size: number;
}

/**
 * Colored calendar with coral header and emerald booking plus badge.
 */
export function QuickBookSvgIcon({ size }: QuickActionSvgProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 48 48" fill="none">
      <Rect
        x="7"
        y="10"
        width="30"
        height="30"
        rx="6"
        fill={IconPalette.white}
        stroke={IconPalette.scopeTeal}
        strokeWidth="2.2"
      />
      <Path
        d="M7 16C7 12.69 9.69 10 13 10H31C34.31 10 37 12.69 37 16V19.5H7V16Z"
        fill={IconPalette.scopeTeal}
      />
      <Rect x="14" y="6" width="3.2" height="7" rx="1.6" fill={IconPalette.scopeNavy} />
      <Rect x="26.8" y="6" width="3.2" height="7" rx="1.6" fill={IconPalette.scopeNavy} />
      <Circle cx="15" cy="26" r="2" fill={IconPalette.scopeSilver} />
      <Circle cx="22" cy="26" r="2" fill={IconPalette.scopeSilver} />
      <Circle cx="15" cy="32.5" r="2" fill={IconPalette.scopeSilver} />
      <Circle cx="35.5" cy="34.5" r="8.5" fill={IconPalette.vaccineEmerald} />
      <Rect x="34.1" y="30" width="2.8" height="9" rx="1.4" fill={IconPalette.white} />
      <Rect x="31" y="33.1" width="9" height="2.8" rx="1.4" fill={IconPalette.white} />
    </Svg>
  );
}

/**
 * Colored clinical clipboard with gold clasp, coral cross, and Rx lines.
 */
export function QuickPrescriptionsSvgIcon({ size }: QuickActionSvgProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 48 48" fill="none">
      <Rect x="10" y="9" width="28" height="33" rx="5" fill={IconPalette.scopeTeal} />
      <Rect x="13.5" y="13" width="21" height="25.5" rx="3" fill={IconPalette.white} />
      <Rect x="17.5" y="6" width="13" height="6" rx="3" fill={IconPalette.scopeGold} />
      <Rect x="20.5" y="19" width="10" height="2.5" rx="1.25" fill={IconPalette.scopeSilver} />
      <Rect x="17.5" y="25" width="13" height="2.5" rx="1.25" fill={IconPalette.scopeSilver} />
      <Rect x="17.5" y="30.5" width="9" height="2.5" rx="1.25" fill={IconPalette.scopeSilver} />
      <Circle cx="34.5" cy="34.5" r="7.5" fill={IconPalette.pillCoral} />
      <Rect x="33.3" y="30.5" width="2.4" height="8" rx="1.2" fill={IconPalette.white} />
      <Rect x="30.5" y="33.3" width="8" height="2.4" rx="1.2" fill={IconPalette.white} />
    </Svg>
  );
}

/**
 * Golden ringing reminder bell with teal sound arcs and crimson badge.
 */
export function QuickRemindersSvgIcon({ size }: QuickActionSvgProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 48 48" fill="none">
      <Defs>
        <LinearGradient id="bellGrad" x1="14" y1="10" x2="34" y2="36" gradientUnits="userSpaceOnUse">
          <Stop offset="0" stopColor={IconPalette.dealGold} />
          <Stop offset="1" stopColor={IconPalette.dealOrange} />
        </LinearGradient>
      </Defs>
      <Path
        d="M9.5 19C8.2 21.5 8.2 24.5 9.5 27M38.5 19C39.8 21.5 39.8 24.5 38.5 27"
        stroke={IconPalette.scopeTeal}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <Circle cx="24" cy="38.5" r="3.5" fill={IconPalette.tabletGoldRim} />
      <Path
        d="M24 9C18.2 9 14 13.4 14 19.2V27.2L11 32.2C10.5 33.1 11.1 34.2 12.1 34.2H35.9C36.9 34.2 37.5 33.1 37 32.2L34 27.2V19.2C34 13.4 29.8 9 24 9Z"
        fill="url(#bellGrad)"
      />
      <Path
        d="M17.5 18.5C17.5 15.8 19.3 13.6 21.5 12.8"
        stroke={IconPalette.highlightCrisp}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <Circle cx="34.5" cy="12.5" r="4.8" fill={IconPalette.bloodMid} stroke={IconPalette.white} strokeWidth="1.6" />
    </Svg>
  );
}

/**
 * Multi-tone family care silhouettes beneath a warm crimson care heart.
 */
export function QuickFamilySvgIcon({ size }: QuickActionSvgProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 48 48" fill="none">
      <Path
        d="M24 14.2C24 14.2 19.2 11 19.2 7.8C19.2 6.2 20.4 5 22 5C23 5 23.6 5.5 24 6.2C24.4 5.5 25 5 26 5C27.6 5 28.8 6.2 28.8 7.8C28.8 11 24 14.2 24 14.2Z"
        fill={IconPalette.scopeHeart}
      />
      <Circle cx="16.5" cy="19.5" r="5" fill={IconPalette.scopeTeal} />
      <Path
        d="M7.5 36.5C7.5 31.25 11.53 27 16.5 27C21.47 27 25.5 31.25 25.5 36.5V39H7.5V36.5Z"
        fill={IconPalette.scopeTeal}
      />
      <Circle cx="32" cy="21" r="4.4" fill={IconPalette.vaccineEmerald} />
      <Path
        d="M24.2 39V36.8C24.2 32.1 27.7 28.2 32 28.2C36.3 28.2 39.8 32.1 39.8 36.8V39H24.2Z"
        fill={IconPalette.vaccineEmerald}
      />
      <Circle cx="24" cy="27.5" r="3.4" fill={IconPalette.scopeGold} />
      <Path
        d="M18.2 39C18.2 35.4 20.8 32.5 24 32.5C27.2 32.5 29.8 35.4 29.8 39H18.2Z"
        fill={IconPalette.scopeGold}
      />
    </Svg>
  );
}
