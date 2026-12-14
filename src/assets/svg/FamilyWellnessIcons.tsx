import Svg, {
  Circle,
  Defs,
  Ellipse,
  G,
  LinearGradient,
  Path,
  Rect,
  Stop,
} from 'react-native-svg';
import { IconPalette } from '../../theme';

export interface SvgIconProps {
  size: number;
}

/**
 * Glossy crimson blood droplet with specular highlight and medical cross.
 */
export function BloodDropSvgIcon({ size }: SvgIconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 48 48" fill="none">
      <Defs>
        <LinearGradient id="bloodGrad" x1="14" y1="6" x2="36" y2="42" gradientUnits="userSpaceOnUse">
          <Stop offset="0" stopColor={IconPalette.bloodLight} />
          <Stop offset="0.55" stopColor={IconPalette.bloodMid} />
          <Stop offset="1" stopColor={IconPalette.bloodDeep} />
        </LinearGradient>
      </Defs>
      <Ellipse cx="24" cy="44" rx="10" ry="2.2" fill={IconPalette.shadowSoft} />
      <Path
        d="M24 5.5C24 5.5 37.5 20.8 37.5 30C37.5 37.46 31.46 43 24 43C16.54 43 10.5 37.46 10.5 30C10.5 20.8 24 5.5 24 5.5Z"
        fill="url(#bloodGrad)"
      />
      <Path
        d="M16.2 28.5C16.2 23.2 19.6 17.5 22.3 13.8C20 19.2 19.2 23.8 19.6 28.6C19.8 30.8 17.8 32.1 16.7 30.8C16.3 30.2 16.2 29.4 16.2 28.5Z"
        fill={IconPalette.highlightSoft}
      />
      <Circle cx="18.2" cy="18.2" r="1.4" fill={IconPalette.highlightCrisp} />
      <Rect x="22.4" y="25.5" width="3.2" height="9" rx="1.4" fill={IconPalette.white} />
      <Rect x="19.5" y="28.4" width="9" height="3.2" rx="1.4" fill={IconPalette.white} />
    </Svg>
  );
}

/**
 * Radiant gold-and-coral discount starburst badge with crisp percent symbol.
 */
export function StealDealSvgIcon({ size }: SvgIconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 48 48" fill="none">
      <Defs>
        <LinearGradient id="dealGrad" x1="8" y1="6" x2="40" y2="42" gradientUnits="userSpaceOnUse">
          <Stop offset="0" stopColor={IconPalette.dealGold} />
          <Stop offset="0.5" stopColor={IconPalette.dealOrange} />
          <Stop offset="1" stopColor={IconPalette.dealCoral} />
        </LinearGradient>
      </Defs>
      <Path
        d="M24 5L28.5 8.5L34.2 7.8L36.5 13L41.8 15.3L41.1 21L44.6 25.5L41.1 30L41.8 35.7L36.5 38L34.2 43.2L28.5 42.5L24 46L19.5 42.5L13.8 43.2L11.5 38L6.2 35.7L6.9 30L3.4 25.5L6.9 21L6.2 15.3L11.5 13L13.8 7.8L19.5 8.5L24 5Z"
        fill="url(#dealGrad)"
      />
      <Circle
        cx="24"
        cy="25.5"
        r="12.5"
        stroke={IconPalette.highlightSoft}
        strokeWidth="1.6"
      />
      <Circle cx="19" cy="20.5" r="2.7" fill={IconPalette.white} />
      <Circle cx="29" cy="30.5" r="2.7" fill={IconPalette.white} />
      <Path
        d="M29.2 19.5L18.8 31.5"
        stroke={IconPalette.white}
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <Path
        d="M9.5 6L10.5 8.5L13 9.5L10.5 10.5L9.5 13L8.5 10.5L6 9.5L8.5 8.5L9.5 6Z"
        fill={IconPalette.dealGold}
      />
      <Path
        d="M39.5 5.5L40.2 7.3L42 8L40.2 8.7L39.5 10.5L38.8 8.7L37 8L38.8 7.3L39.5 5.5Z"
        fill={IconPalette.dealCoral}
      />
    </Svg>
  );
}

/**
 * Multi-tone teal, navy, and gold stethoscope with floating red care heart.
 */
export function DoctorVisitSvgIcon({ size }: SvgIconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 48 48" fill="none">
      <Path
        d="M12.5 9V18.5C12.5 23.75 16.75 28 22 28C27.25 28 31.5 23.75 31.5 18.5V9"
        stroke={IconPalette.scopeNavy}
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <Circle cx="12.5" cy="8.5" r="2.6" fill={IconPalette.scopeTeal} />
      <Circle cx="31.5" cy="8.5" r="2.6" fill={IconPalette.scopeTeal} />
      <Path
        d="M22 28V33.5C22 38.2 25.8 41.5 30.5 41.5C35.2 41.5 38.5 38.2 38.5 33.5V29.5"
        stroke={IconPalette.scopeTeal}
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <Circle cx="38.5" cy="25.5" r="5.5" fill={IconPalette.scopeGold} />
      <Circle cx="38.5" cy="25.5" r="3.4" fill={IconPalette.scopeSilver} />
      <Circle cx="38.5" cy="25.5" r="1.4" fill={IconPalette.scopeTealDark} />
      <Path
        d="M39.5 15.5C39.5 15.5 34.5 12.2 34.5 9C34.5 7.4 35.8 6.2 37.3 6.2C38.3 6.2 39.1 6.7 39.5 7.5C39.9 6.7 40.7 6.2 41.7 6.2C43.2 6.2 44.5 7.4 44.5 9C44.5 12.2 39.5 15.5 39.5 15.5Z"
        fill={IconPalette.scopeHeart}
      />
    </Svg>
  );
}

/**
 * Coral-and-teal glossy two-tone capsule paired with a golden tablet.
 */
export function PharmacySvgIcon({ size }: SvgIconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 48 48" fill="none">
      <Defs>
        <LinearGradient id="capsuleTop" x1="12" y1="8" x2="26" y2="24" gradientUnits="userSpaceOnUse">
          <Stop offset="0" stopColor={IconPalette.pillCoral} />
          <Stop offset="1" stopColor={IconPalette.pillCoralDark} />
        </LinearGradient>
        <LinearGradient id="capsuleBottom" x1="14" y1="22" x2="28" y2="38" gradientUnits="userSpaceOnUse">
          <Stop offset="0" stopColor={IconPalette.pillTeal} />
          <Stop offset="1" stopColor={IconPalette.pillTealDark} />
        </LinearGradient>
      </Defs>
      <G transform="rotate(-35 21 23)">
        <Path
          d="M13 15C13 10.58 16.58 7 21 7C25.42 7 29 10.58 29 15V23H13V15Z"
          fill="url(#capsuleTop)"
        />
        <Path
          d="M13 23H29V31C29 35.42 25.42 39 21 39C16.58 39 13 35.42 13 31V23Z"
          fill="url(#capsuleBottom)"
        />
        <Path
          d="M16.5 13.5C16.5 11.8 17.7 10.5 19 10.2"
          stroke={IconPalette.highlightCrisp}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </G>
      <Circle cx="33.5" cy="33.5" r="9.2" fill={IconPalette.tabletGoldRim} />
      <Circle cx="33.5" cy="32.5" r="8.2" fill={IconPalette.tabletGold} />
      <Path
        d="M28.5 29.5L38.5 35.5"
        stroke={IconPalette.white}
        strokeWidth="2"
        strokeLinecap="round"
      />
    </Svg>
  );
}

/**
 * Calibrated clinical syringe with emerald vaccine serum and shimmering drop.
 */
export function VaccineSvgIcon({ size }: SvgIconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 48 48" fill="none">
      <Defs>
        <LinearGradient id="serumGrad" x1="14" y1="20" x2="28" y2="34" gradientUnits="userSpaceOnUse">
          <Stop offset="0" stopColor={IconPalette.vaccineEmerald} />
          <Stop offset="1" stopColor={IconPalette.vaccineEmeraldDeep} />
        </LinearGradient>
      </Defs>
      <G transform="rotate(-45 24 24)">
        <Rect
          x="18.5"
          y="12"
          width="11"
          height="21"
          rx="2.5"
          fill={IconPalette.syringeGlass}
          stroke={IconPalette.syringeRim}
          strokeWidth="1.8"
        />
        <Rect x="20" y="19" width="8" height="12.5" rx="1.2" fill="url(#serumGrad)" />
        <Rect x="22" y="8" width="4" height="4" rx="1" fill={IconPalette.syringeRim} />
        <Path
          d="M24 2.5V8"
          stroke={IconPalette.needleSteel}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <Path
          d="M16 33H32"
          stroke={IconPalette.plungerTeal}
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <Rect x="22.2" y="33" width="3.6" height="8" fill={IconPalette.plungerTeal} />
        <Path
          d="M18.5 41.5H29.5"
          stroke={IconPalette.plungerTeal}
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <Path
          d="M19 16.5H22.5M19 21H22.5M19 25.5H22.5"
          stroke={IconPalette.scopeTealDark}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </G>
      <Path
        d="M40.5 7.5C40.5 7.5 43.2 10.8 43.2 12.6C43.2 14.1 42 15.2 40.5 15.2C39 15.2 37.8 14.1 37.8 12.6C37.8 10.8 40.5 7.5 40.5 7.5Z"
        fill={IconPalette.vaccineEmerald}
      />
    </Svg>
  );
}
