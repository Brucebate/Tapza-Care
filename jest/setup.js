/* eslint-env jest */

require('react-native-gesture-handler/jestSetup');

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
  const { Text, View } = require('react-native');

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
      createAnimatedComponent: Component =>
        React.forwardRef((props, ref) =>
          React.createElement(Component, { ...props, ref }),
        ),
      call: () => {},
    },
    useSharedValue: initial => ({ value: initial }),
    useAnimatedStyle: updater => updater(),
    withTiming: toValue => toValue,
    withSpring: toValue => toValue,
    runOnJS: fn => fn,
    Easing: {
      bezier: () => () => 0,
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
