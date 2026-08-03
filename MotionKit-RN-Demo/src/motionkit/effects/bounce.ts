import {
  useAnimatedStyle,
  withSpring,
  withSequence,
  withTiming,
  SharedValue,
} from 'react-native-reanimated';

export const useBounce = (isActive: SharedValue<number>) => {
  return useAnimatedStyle(() => ({
    transform: [
      {
        translateY: isActive.value
          ? withSequence(
              withTiming(-30, {duration: 150}),
              withSpring(0, {damping: 4, stiffness: 300}),
            )
          : 0,
      },
    ],
  }));
};

export default useBounce;
