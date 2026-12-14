import {
  Dimensions,
  PixelRatio,
  type ScaledSize,
  useWindowDimensions,
} from 'react-native';

const guidelineBaseWidth = 375;
const guidelineBaseHeight = 812;

const initialDims = Dimensions.get('window');

let width = initialDims.width || guidelineBaseWidth;
let height = initialDims.height || guidelineBaseHeight;

const dimensionSubscription = Dimensions.addEventListener(
  'change',
  ({ window }: { window: ScaledSize }) => {
    width = window.width || width;
    height = window.height || height;
  },
);

export { dimensionSubscription };

const rfValue = (size: number, standardHeight = guidelineBaseHeight) => {
  const heightScale = height / standardHeight;
  return PixelRatio.roundToNearestPixel(size * heightScale);
};

const rfPercentage = (percent: number) =>
  PixelRatio.roundToNearestPixel((percent * height) / 100);

export const isTablet = () => Math.min(width, height) >= 600;

const scale = (size: number) => (width / guidelineBaseWidth) * size;

const verticalScale = (size: number) => (height / guidelineBaseHeight) * size;

export const ms = (size: number, factor = 0.5) =>
  size + (scale(size) - size) * factor;

export const normalizeFont = (size: number) => {
  let newSize = rfValue(size, guidelineBaseHeight);
  if (isTablet()) {
    newSize *= 1.1;
  }
  return Math.round(PixelRatio.roundToNearestPixel(newSize));
};

export const normalize = (size: number) => {
  let newSize = ms(size);
  if (width <= 360) {
    newSize *= 0.95;
  }
  if (width >= 420 && !isTablet()) {
    newSize *= 1.05;
  }
  if (isTablet()) {
    newSize *= 1.1;
  }
  return Math.round(PixelRatio.roundToNearestPixel(newSize));
};

export const normalizeVertical = (size: number) =>
  Math.round(PixelRatio.roundToNearestPixel(verticalScale(size)));

export const wp = (percent: number) => (width * percent) / 100;

export const hp = (percent: number) => (height * percent) / 100;

export const rf = (percent: number) => rfPercentage(percent);

export const responsiveFont = (size: number) => {
  let newSize = ms(size, 0.25);
  if (width <= 360) {
    newSize *= 0.95;
  }
  if (isTablet()) {
    newSize *= 1.08;
  }
  return Math.round(PixelRatio.roundToNearestPixel(newSize));
};

export const responsiveText = <
  T extends { fontSize: number; lineHeight?: number },
>(
  preset: T,
): Omit<T, 'fontSize' | 'lineHeight'> & {
  fontSize: number;
  lineHeight?: number;
} => ({
  ...preset,
  fontSize: responsiveFont(preset.fontSize),
  ...(preset.lineHeight !== undefined
    ? { lineHeight: responsiveFont(preset.lineHeight) }
    : {}),
});

export const SCREEN_WIDTH = width;
export const SCREEN_HEIGHT = height;

export const useResponsive = () => {
  const { width: w, height: h } = useWindowDimensions();

  const tablet = Math.min(w, h) >= 600;

  const scaleLocal = (size: number) => (w / guidelineBaseWidth) * size;
  const verticalScaleLocal = (size: number) => (h / guidelineBaseHeight) * size;
  const msLocal = (size: number, factor = 0.5) =>
    size + (scaleLocal(size) - size) * factor;

  const rfValueLocal = (size: number, standardHeight = guidelineBaseHeight) =>
    PixelRatio.roundToNearestPixel(size * (h / standardHeight));

  const normalizeLocal = (size: number) => {
    let newSize = msLocal(size);
    if (w <= 360) {
      newSize *= 0.95;
    }
    if (w >= 420 && !tablet) {
      newSize *= 1.05;
    }
    if (tablet) {
      newSize *= 1.1;
    }
    return Math.round(PixelRatio.roundToNearestPixel(newSize));
  };

  const normalizeFontLocal = (size: number) => {
    let newSize = rfValueLocal(size, guidelineBaseHeight);
    if (tablet) {
      newSize *= 1.1;
    }
    return Math.round(PixelRatio.roundToNearestPixel(newSize));
  };

  return {
    screenWidth: w,
    screenHeight: h,
    isTablet: tablet,
    wp: (percent: number) => (w * percent) / 100,
    hp: (percent: number) => (h * percent) / 100,
    ms: msLocal,
    normalize: normalizeLocal,
    normalizeFont: normalizeFontLocal,
    normalizeVertical: (size: number) =>
      Math.round(PixelRatio.roundToNearestPixel(verticalScaleLocal(size))),
    rf: (percent: number) =>
      PixelRatio.roundToNearestPixel((percent * h) / 100),
  };
};
