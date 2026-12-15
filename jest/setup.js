/* eslint-env jest */

require('react-native-gesture-handler/jestSetup');
require('react-native-gesture-handler/jest-setup/disableRootViewCheck');

jest.mock('react-native-safe-area-context', () => {
  const React = require('react');
  const { View } = require('react-native');
  const inset = { top: 0, right: 0, bottom: 0, left: 0 };
  const frame = { x: 0, y: 0, width: 390, height: 844 };
  const SafeAreaInsetsContext = React.createContext(inset);
  const SafeAreaFrameContext = React.createContext(frame);

  return {
    SafeAreaProvider: ({ children }) =>
      React.createElement(
        SafeAreaInsetsContext.Provider,
        { value: inset },
        React.createElement(
          SafeAreaFrameContext.Provider,
          { value: frame },
          children,
        ),
      ),
    SafeAreaConsumer: ({ children }) => children(inset),
    SafeAreaInsetsContext,
    SafeAreaFrameContext,
    SafeAreaView: ({ children, ...props }) =>
      React.createElement(View, props, children),
    useSafeAreaInsets: () => inset,
    useSafeAreaFrame: () => frame,
    initialWindowMetrics: { insets: inset, frame },
  };
});

jest.mock('react-native-bootsplash', () => ({
  hide: jest.fn().mockResolvedValue(undefined),
  isVisible: jest.fn().mockReturnValue(false),
  useHideAnimation: jest.fn().mockReturnValue({
    container: {},
    logo: { source: 0 },
    brand: { source: 0 },
  }),
}));

jest.mock('react-native-worklets', () =>
  require('react-native-worklets/lib/module/mock'),
);

jest.mock('react-native-reanimated', () => {
  const React = require('react');
  const { ScrollView, Text, View } = require('react-native');

  const createEnteringMock = () => {
    const chain = {
      duration: () => chain,
      delay: () => chain,
      springify: () => chain,
    };
    return chain;
  };

  return {
    __esModule: true,
    default: {
      View,
      Text,
      ScrollView,
      createAnimatedComponent: Component =>
        React.forwardRef((props, ref) =>
          React.createElement(Component, { ...props, ref }),
        ),
      call: () => {},
    },
    useSharedValue: initial => ({ value: initial }),
    useAnimatedStyle: updater => updater(),
    useComposedEventHandler: () => () => {},
    useHandler: () => ({
      doDependenciesDiffer: false,
      context: { lastUpdateEvent: undefined },
    }),
    useEvent: callback => callback || (() => {}),
    setGestureState: jest.fn(),
    isSharedValue: value =>
      Boolean(value && typeof value === 'object' && 'value' in value),
    NativeEventsManager: class MockNativeEventsManager {
      attachEvents() {}
      detachEvents() {}
      updateEvents() {}
    },
    useAnimatedReaction: (prepare, react) => {
      const value = prepare();
      react(value, undefined);
    },
    useAnimatedScrollHandler: () => () => {},
    interpolate: (_value, _inputRange, outputRange) => outputRange[0],
    interpolateColor: (_value, _inputRange, outputRange) => outputRange[0],
    Extrapolation: {
      CLAMP: 'clamp',
      EXTEND: 'extend',
      IDENTITY: 'identity',
    },
    withTiming: toValue => toValue,
    withSpring: toValue => toValue,
    withRepeat: animation => animation,
    withSequence: (...animations) => animations[animations.length - 1],
    cancelAnimation: jest.fn(),
    runOnJS: fn => fn,
    Easing: {
      bezier: () => () => 0,
      linear: () => 0,
      ease: () => 0,
      inOut: fn => fn,
    },
    FadeInDown: createEnteringMock(),
    FadeIn: createEnteringMock(),
  };
});

jest.mock('react-native-linear-gradient', () => {
  const React = require('react');
  const { View } = require('react-native');
  return function MockLinearGradient(props) {
    return React.createElement(View, props, props.children);
  };
});

jest.mock('react-native-svg', () => {
  const React = require('react');
  const { View } = require('react-native');
  const createSvgMock = name =>
    function MockSvgElement(props) {
      return React.createElement(
        View,
        { ...props, testID: props?.testID || `svg-${name}` },
        props.children,
      );
    };

  return {
    __esModule: true,
    default: createSvgMock('Svg'),
    Svg: createSvgMock('Svg'),
    Path: createSvgMock('Path'),
    Circle: createSvgMock('Circle'),
    Ellipse: createSvgMock('Ellipse'),
    Rect: createSvgMock('Rect'),
    Line: createSvgMock('Line'),
    Polygon: createSvgMock('Polygon'),
    Polyline: createSvgMock('Polyline'),
    G: createSvgMock('G'),
    Defs: createSvgMock('Defs'),
    LinearGradient: createSvgMock('LinearGradient'),
    RadialGradient: createSvgMock('RadialGradient'),
    Stop: createSvgMock('Stop'),
  };
});

jest.mock('lucide-react-native', () => {
  const React = require('react');
  const { View } = require('react-native');
  return new Proxy(
    {},
    {
      get: (_target, iconName) => {
        if (iconName === '__esModule') {
          return true;
        }
        return function MockLucideIcon(props) {
          return React.createElement(View, {
            ...props,
            testID: props?.testID || `icon-${String(iconName)}`,
          });
        };
      },
    },
  );
});

jest.mock('react-native-mmkv', () => {
  const stores = new Map();

  return {
    createMMKV: jest.fn(({ id = 'default' } = {}) => {
      if (!stores.has(id)) {
        stores.set(id, new Map());
      }
      const store = stores.get(id);

      return {
        set: (key, value) => store.set(key, value),
        getString: key => {
          const val = store.get(key);
          return typeof val === 'string' ? val : undefined;
        },
        getBoolean: key => {
          const val = store.get(key);
          return typeof val === 'boolean' ? val : undefined;
        },
        getNumber: key => {
          const val = store.get(key);
          return typeof val === 'number' ? val : undefined;
        },
        remove: key => store.delete(key),
        clearAll: () => store.clear(),
        contains: key => store.has(key),
        getAllKeys: () => Array.from(store.keys()),
      };
    }),
  };
});

jest.mock('@gorhom/bottom-sheet', () => {
  const React = require('react');
  const { ScrollView, TextInput, View } = require('react-native');

  const BottomSheetModal = React.forwardRef((props, ref) => {
    React.useImperativeHandle(ref, () => ({
      present: jest.fn(),
      dismiss: jest.fn(),
    }));
    return React.createElement(View, props, props.children);
  });

  return {
    __esModule: true,
    default: View,
    BottomSheetModal,
    BottomSheetModalProvider: ({ children }) =>
      React.createElement(React.Fragment, null, children),
    BottomSheetView: View,
    BottomSheetScrollView: ScrollView,
    BottomSheetTextInput: TextInput,
    BottomSheetBackdrop: View,
  };
});

jest.mock('lottie-react-native', () => {
  const React = require('react');
  const { View } = require('react-native');
  return React.forwardRef((props, ref) => {
    React.useImperativeHandle(ref, () => ({
      play: jest.fn(),
      reset: jest.fn(),
      pause: jest.fn(),
      resume: jest.fn(),
    }));
    return React.createElement(View, {
      ...props,
      testID: props?.testID || 'lottie-view',
    });
  });
});
