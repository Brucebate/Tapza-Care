import { useEffect } from 'react';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  cancelAnimation,
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import Svg, {
  Circle,
  Defs,
  G,
  LinearGradient,
  Path,
  RadialGradient,
  Stop,
} from 'react-native-svg';
import { IconPalette, Motion, Palette } from '../../theme';
import { styles } from './DiwaliFestivalIcons.styles';

export interface DiwaliSvgProps {
  size?: number;
  testID?: string;
  movable?: boolean;
}

export interface ToranSvgProps {
  width?: number | string;
  height?: number;
  testID?: string;
}

/**
 * Animated earthen Diya oil lamp SVG icon: clay bowl stays anchored while the
 * glowing saffron flame & radial halo flicker continuously on the UI thread.
 */
export function DiyaSvgIcon({ size = 24, testID }: DiwaliSvgProps) {
  const flameProgress = useSharedValue(0);

  useEffect(() => {
    flameProgress.value = withRepeat(
      withSequence(
        withTiming(1, {
          duration: Motion.festive.flameFlickerMs,
          easing: Easing.inOut(Easing.ease),
        }),
        withTiming(0, {
          duration: Motion.festive.flameFlickerMs,
          easing: Easing.inOut(Easing.ease),
        }),
      ),
      -1,
      false,
    );
    return () => {
      cancelAnimation(flameProgress);
    };
  }, [flameProgress]);

  const flameAnimatedStyle = useAnimatedStyle(() => {
    const minS = Motion.festive.flameMinScale;
    const maxS = Motion.festive.flameMaxScale;
    const scale = minS + (maxS - minS) * flameProgress.value;
    const rotateDeg = -3 + 6 * flameProgress.value;
    return {
      transform: [
        { translateY: -0.8 * flameProgress.value },
        { scale },
        { rotate: `${rotateDeg}deg` },
      ],
    };
  });

  return (
    <Animated.View
      testID={testID}
      style={[styles.diyaWrapper, { width: size, height: size }]}
    >
      {/* Stationary terracotta bowl + golden rim */}
      <Svg width={size} height={size} viewBox="0 0 48 48">
        <Defs>
          <LinearGradient id="diyaBowlGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <Stop offset="0%" stopColor={IconPalette.diyaClay} />
            <Stop offset="100%" stopColor={IconPalette.diyaClayDark} />
          </LinearGradient>
        </Defs>

        <Path
          d="M8 26.5 C12.5 29.2 18.2 30.2 24 30.2 C29.8 30.2 35.5 29.2 40 26.5 C36.5 24.4 30.8 23.6 24 23.6 C17.2 23.6 11.5 24.4 8 26.5 Z"
          fill={IconPalette.diyaGoldRim}
        />
        <Path
          d="M8 26.5 C9.5 36.2 16 41 24 41 C32 41 38.5 36.2 40 26.5 C35 28.8 29.6 29.6 24 29.6 C18.4 29.6 13 28.8 8 26.5 Z"
          fill="url(#diyaBowlGrad)"
        />
        <Circle cx="16" cy="34" r="1.4" fill={IconPalette.diyaGoldRim} />
        <Circle cx="24" cy="35.5" r="1.6" fill={IconPalette.diyaGoldRim} />
        <Circle cx="32" cy="34" r="1.4" fill={IconPalette.diyaGoldRim} />
      </Svg>

      {/* Flickering halo + flame */}
      <Animated.View
        pointerEvents="none"
        style={[styles.diyaFlameOverlay, flameAnimatedStyle]}
      >
        <Svg width={size} height={size} viewBox="0 0 48 48">
          <Defs>
            <RadialGradient id="diyaHalo" cx="50%" cy="32%" r="48%">
              <Stop
                offset="0%"
                stopColor={IconPalette.flameMid}
                stopOpacity="0.9"
              />
              <Stop
                offset="60%"
                stopColor={IconPalette.flameOuter}
                stopOpacity="0.3"
              />
              <Stop
                offset="100%"
                stopColor={IconPalette.flameOuter}
                stopOpacity="0"
              />
            </RadialGradient>
            <LinearGradient id="flameGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <Stop offset="0%" stopColor={IconPalette.flameCore} />
              <Stop offset="45%" stopColor={IconPalette.flameMid} />
              <Stop offset="100%" stopColor={IconPalette.flameOuter} />
            </LinearGradient>
          </Defs>

          <Circle cx="24" cy="17" r="16" fill="url(#diyaHalo)" />
          <Path
            d="M24 5 C28.5 11.5 31 15.8 31 20 C31 23.9 27.9 26.8 24 26.8 C20.1 26.8 17 23.9 17 20 C17 15.8 19.5 11.5 24 5 Z"
            fill="url(#flameGrad)"
          />
          <Path
            d="M24 12 C26.2 15.8 27.4 18.2 27.4 20.5 C27.4 22.6 25.9 24.2 24 24.2 C22.1 24.2 20.6 22.6 20.6 20.5 C20.6 18.2 21.8 15.8 24 12 Z"
            fill={IconPalette.flameCore}
          />
        </Svg>
      </Animated.View>
    </Animated.View>
  );
}

const TORAN_SCALLOPS = [0, 65, 130, 195, 260, 325] as const;

/**
 * Full-width Diwali marigold & mango-leaf Toran garland with subtle breeze sway.
 */
export function ToranGarlandSvg({
  width = '100%',
  height = 28,
  testID,
}: ToranSvgProps) {
  const sway = useSharedValue(-1);

  useEffect(() => {
    sway.value = withRepeat(
      withTiming(1, {
        duration: Motion.festive.toranSwayMs,
        easing: Easing.inOut(Easing.ease),
      }),
      -1,
      true,
    );
    return () => {
      cancelAnimation(sway);
    };
  }, [sway]);

  const toranAnimatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: sway.value * Motion.festive.toranShiftPx },
      { rotate: `${sway.value * 0.4}deg` },
    ],
  }));

  return (
    <Animated.View testID={testID} style={[styles.toranWrapper, toranAnimatedStyle]}>
      <Svg
        width={width}
        height={height}
        viewBox="0 0 390 36"
        preserveAspectRatio="none"
      >
        <Path
          d="M0 2 L390 2"
          stroke={IconPalette.diyaGoldRim}
          strokeWidth="2"
        />
        {TORAN_SCALLOPS.map(offset => {
          const cx = offset + 32.5;
          return (
            <G key={offset}>
              <Path
                d={`M${offset + 12} 3 C${offset + 9} 13 ${offset + 12} 21 ${offset + 17} 23 C${offset + 20} 18 ${offset + 20} 10 ${offset + 12} 3 Z`}
                fill={IconPalette.toranLeaf}
              />
              <Path
                d={`M${offset + 53} 3 C${offset + 56} 13 ${offset + 53} 21 ${offset + 48} 23 C${offset + 45} 18 ${offset + 45} 10 ${offset + 53} 3 Z`}
                fill={IconPalette.toranLeafDark}
              />
              <Path
                d={`M${offset} 3 Q${cx} 27 ${offset + 65} 3`}
                stroke={IconPalette.diyaGoldRim}
                strokeWidth="1.6"
                fill="none"
              />
              <Circle
                cx={offset + 18}
                cy={11}
                r={4.2}
                fill={IconPalette.marigoldBright}
              />
              <Circle
                cx={offset + 47}
                cy={11}
                r={4.2}
                fill={IconPalette.marigoldBright}
              />
              <Circle cx={cx} cy={16} r={6} fill={IconPalette.marigoldDeep} />
              <Circle
                cx={cx}
                cy={16}
                r={3.5}
                fill={IconPalette.marigoldBright}
              />
              <Path
                d={`M${cx - 3} 24 L${cx + 3} 24 L${cx + 4.5} 31 L${cx - 4.5} 31 Z`}
                fill={IconPalette.diyaGoldRim}
              />
              <Circle cx={cx} cy={32.5} r={1.8} fill={IconPalette.flameCore} />
            </G>
          );
        })}
      </Svg>
    </Animated.View>
  );
}

const MANDALA_ANGLES = [
  0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330,
] as const;

/**
 * Symmetrical lotus & petal Rangoli mandala SVG watermark with calm slow rotation.
 */
export function RangoliMandalaSvg({ size = 150, testID }: DiwaliSvgProps) {
  const rotation = useSharedValue(0);

  useEffect(() => {
    rotation.value = withRepeat(
      withTiming(360, {
        duration: Motion.festive.rangoliRotateMs,
        easing: Easing.linear,
      }),
      -1,
      false,
    );
    return () => {
      cancelAnimation(rotation);
    };
  }, [rotation]);

  const mandalaAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotation.value}deg` }],
  }));

  return (
    <Animated.View
      testID={testID}
      style={[styles.centered, mandalaAnimatedStyle]}
    >
      <Svg width={size} height={size} viewBox="0 0 120 120">
        <G origin="60, 60">
          <Circle
            cx="60"
            cy="60"
            r="54"
            stroke={IconPalette.diyaGoldRim}
            strokeWidth="1.5"
            strokeDasharray="4 4"
            fill="none"
          />
          <Circle
            cx="60"
            cy="60"
            r="42"
            stroke={IconPalette.rangoliGold}
            strokeWidth="1.2"
            fill="none"
          />
          {MANDALA_ANGLES.map(angle => (
            <G key={angle} rotation={angle} origin="60, 60">
              <Path
                d="M60 10 C65 20 65 28 60 36 C55 28 55 20 60 10 Z"
                fill={IconPalette.marigoldBright}
                opacity="0.7"
              />
              <Path
                d="M60 22 C63.5 30 63.5 38 60 44 C56.5 38 56.5 30 60 22 Z"
                fill={IconPalette.rangoliMagenta}
                opacity="0.65"
              />
              <Circle
                cx="60"
                cy="12"
                r="2"
                fill={IconPalette.flameCore}
                opacity="0.85"
              />
            </G>
          ))}
          <Circle
            cx="60"
            cy="60"
            r="14"
            fill={IconPalette.rangoliGold}
            opacity="0.75"
          />
          <Circle
            cx="60"
            cy="60"
            r="8"
            fill={IconPalette.rangoliMagenta}
            opacity="0.85"
          />
          <Circle cx="60" cy="60" r="3.5" fill={IconPalette.flameCore} />
        </G>
      </Svg>
    </Animated.View>
  );
}

/**
 * Swinging Diwali Kandeel hanging lantern SVG. When `movable` is enabled, users
 * can pan-drag the lantern and release it to spring smoothly back into a swing.
 */
export function FestiveLanternSvg({
  size = 44,
  testID,
  movable = false,
}: DiwaliSvgProps) {
  const swing = useSharedValue(-1);
  const dragX = useSharedValue(0);
  const dragY = useSharedValue(0);

  useEffect(() => {
    swing.value = withRepeat(
      withTiming(1, {
        duration: Motion.festive.lanternSwingMs,
        easing: Easing.inOut(Easing.ease),
      }),
      -1,
      true,
    );
    return () => {
      cancelAnimation(swing);
    };
  }, [swing]);

  const panGesture = Gesture.Pan()
    .enabled(movable)
    .activeOffsetX([-6, 6])
    .onUpdate(event => {
      dragX.value = Math.max(-44, Math.min(44, event.translationX));
      dragY.value = Math.max(-24, Math.min(24, event.translationY));
    })
    .onEnd(() => {
      dragX.value = withSpring(0, { damping: 10, stiffness: 130 });
      dragY.value = withSpring(0, { damping: 10, stiffness: 130 });
    });

  const lanternAnimatedStyle = useAnimatedStyle(() => {
    const swingDeg = swing.value * Motion.festive.lanternMaxDeg;
    const dragTiltDeg = -dragX.value * 0.25;
    return {
      transform: [
        { translateX: dragX.value },
        { translateY: dragY.value + Math.abs(swing.value) * 2 },
        { rotate: `${swingDeg + dragTiltDeg}deg` },
      ],
    };
  });

  const lanternVisual = (
    <Animated.View
      testID={testID}
      style={[styles.centered, lanternAnimatedStyle]}
    >
      <Svg width={size} height={size} viewBox="0 0 48 56">
        <Path d="M24 0 L24 8" stroke={IconPalette.diyaGoldRim} strokeWidth="2" />
        <Path d="M17 12 L24 7 L31 12 Z" fill={IconPalette.diyaGoldRim} />
        <Path
          d="M13 14 L35 14 L39 25 L34 38 L14 38 L9 25 Z"
          fill={IconPalette.lanternCrimson}
          stroke={IconPalette.lanternGold}
          strokeWidth="1.6"
        />
        <Path
          d="M24 16 L32 25 L24 35 L16 25 Z"
          fill={IconPalette.lanternGold}
        />
        <Circle cx="24" cy="25.5" r="3.5" fill={IconPalette.flameCore} />
        <Path
          d="M17 38 L15 49"
          stroke={IconPalette.diyaGoldRim}
          strokeWidth="1.8"
        />
        <Path
          d="M24 38 L24 52"
          stroke={IconPalette.flameMid}
          strokeWidth="2"
        />
        <Path
          d="M31 38 L33 49"
          stroke={IconPalette.diyaGoldRim}
          strokeWidth="1.8"
        />
      </Svg>
    </Animated.View>
  );

  if (!movable) {
    return lanternVisual;
  }

  return <GestureDetector gesture={panGesture}>{lanternVisual}</GestureDetector>;
}

/**
 * Festive 4-point Diwali sparkle cluster SVG with gentle twinkle pulse.
 */
export function FestiveSparkleSvg({ size = 24, testID }: DiwaliSvgProps) {
  const pulse = useSharedValue(0);

  useEffect(() => {
    pulse.value = withRepeat(
      withTiming(1, {
        duration: Motion.festive.sparkleTwinkleMs,
        easing: Easing.inOut(Easing.ease),
      }),
      -1,
      true,
    );
    return () => {
      cancelAnimation(pulse);
    };
  }, [pulse]);

  const sparkleAnimatedStyle = useAnimatedStyle(() => {
    const minS = Motion.festive.sparkleMinScale;
    const maxS = Motion.festive.sparkleMaxScale;
    const scale = minS + (maxS - minS) * pulse.value;
    return {
      opacity: 0.75 + 0.25 * pulse.value,
      transform: [{ scale }, { rotate: `${-8 + 16 * pulse.value}deg` }],
    };
  });

  return (
    <Animated.View
      testID={testID}
      style={[styles.centered, sparkleAnimatedStyle]}
    >
      <Svg width={size} height={size} viewBox="0 0 32 32">
        <Path
          d="M16 2 L18.8 11.2 L28 14 L18.8 16.8 L16 26 L13.2 16.8 L4 14 L13.2 11.2 Z"
          fill={IconPalette.flameOuter}
        />
        <Path
          d="M25 20 L26.2 23.8 L30 25 L26.2 26.2 L25 30 L23.8 26.2 L20 25 L23.8 23.8 Z"
          fill={Palette.festivalPrimary}
        />
        <Circle cx="7" cy="6" r="2" fill={IconPalette.marigoldBright} />
      </Svg>
    </Animated.View>
  );
}
