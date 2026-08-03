import {
  useSharedValue,
  useAnimatedStyle,
  useAnimatedReaction,
  withRepeat,
  withTiming,
  SharedValue,
} from 'react-native-reanimated';

export const usePathMotion = (isActive: SharedValue<number>) => {
  const progress = useSharedValue(0);

  useAnimatedReaction(
    () => isActive.value,
    active => {
      if (active) {
        progress.value = 0;
        progress.value = withRepeat(
          withTiming(1, {duration: 2000}),
          -1,
          false,
        );
      } else {
        progress.value = withTiming(0, {duration: 300});
      }
    },
  );

  return useAnimatedStyle(() => {
    const angle = progress.value * 2 * Math.PI;
    return {
      transform: [
        {translateX: Math.sin(angle) * 50},
        {translateY: Math.cos(angle) * 30},
      ],
    };
  });
};

export default usePathMotion;
