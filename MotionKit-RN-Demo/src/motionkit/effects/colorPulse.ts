import {
  useSharedValue,
  useAnimatedStyle,
  useAnimatedReaction,
  withRepeat,
  withTiming,
  interpolateColor,
  SharedValue,
} from 'react-native-reanimated';

export const useColorPulse = (isActive: SharedValue<number>) => {
  const progress = useSharedValue(0);

  useAnimatedReaction(
    () => isActive.value,
    active => {
      if (active) {
        progress.value = withRepeat(
          withTiming(1, {duration: 1000}),
          -1,
          true,
        );
      } else {
        progress.value = withTiming(0, {duration: 300});
      }
    },
  );

  return useAnimatedStyle(() => ({
    backgroundColor: interpolateColor(
      progress.value,
      [0, 1],
      ['#1976D2', '#9C27B0'],
    ),
  }));
};

export default useColorPulse;
