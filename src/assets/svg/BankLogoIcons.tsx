import Svg, { Circle, Ellipse, G, Path, Rect } from 'react-native-svg';
import { IconPalette } from '../../theme';

export interface BankSvgProps {
  size: number;
}

/**
 * Lightweight Kotak Bank vector emblem on brand crimson tile.
 */
export function KotakBankSvgIcon({ size }: BankSvgProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <Rect width="40" height="40" fill={IconPalette.kotakRed} />
      <Circle cx="20" cy="20" r="14.5" fill={IconPalette.kotakNavy} />
      <Path
        d="M14.2 15.2C10.2 15.2 9.8 24.8 14.2 24.8C17.2 24.8 22.8 15.2 26.2 15.2C28.6 15.2 29.8 16.5 30.2 18"
        stroke={IconPalette.white}
        strokeWidth="3.2"
        strokeLinecap="butt"
      />
      <Path
        d="M14.2 15.2C16.2 15.2 18.2 17.5 19.6 19.6M21.4 22.2C22.9 23.9 24.5 24.8 26.4 24.8C28.7 24.8 29.8 23.5 30.2 22"
        stroke={IconPalette.white}
        strokeWidth="3.2"
        strokeLinecap="butt"
      />
      <Path
        d="M18.4 10.6L21.6 9.4V29.4L18.4 30.6V10.6Z"
        fill={IconPalette.kotakRed}
      />
    </Svg>
  );
}

/**
 * Lightweight HDFC Bank geometric square emblem on white tile.
 */
export function HdfcBankSvgIcon({ size }: BankSvgProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <Rect width="40" height="40" fill={IconPalette.white} />
      <Rect x="7" y="7" width="26" height="26" fill={IconPalette.hdfcRed} />
      <Rect x="18.2" y="7" width="3.6" height="26" fill={IconPalette.white} />
      <Rect x="7" y="18.2" width="26" height="3.6" fill={IconPalette.white} />
      <Rect x="11.6" y="11.6" width="16.8" height="16.8" fill={IconPalette.white} />
      <Rect x="15.2" y="15.2" width="9.6" height="9.6" fill={IconPalette.hdfcBlue} />
    </Svg>
  );
}

/**
 * Lightweight ICICI Bank tilted oval emblem on white tile.
 */
export function IciciBankSvgIcon({ size }: BankSvgProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <Rect width="40" height="40" fill={IconPalette.white} />
      <G transform="rotate(-36 20 20)">
        <Ellipse cx="18.8" cy="21" rx="14.5" ry="9.8" fill={IconPalette.iciciOrange} />
        <Ellipse cx="20.4" cy="19.6" rx="13.2" ry="8.8" fill={IconPalette.iciciMaroon} />
      </G>
      <Circle cx="23.2" cy="13.2" r="2.7" fill={IconPalette.white} />
      <Path
        d="M16 19.6C18.6 18.2 21.8 18 22.8 19.2C23.3 19.9 22.8 21.4 22.2 23L19.6 30.2H16.2L18.6 22.6C18.9 21.6 18.2 20.8 16 20.8V19.6Z"
        fill={IconPalette.white}
      />
    </Svg>
  );
}
