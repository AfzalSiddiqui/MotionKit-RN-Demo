import {useAnimatedStyle, withTiming, SharedValue} from 'react-native-reanimated';

export const useRotateCounterClockwise = (isActive: SharedValue<number>, duration: number = 800) => {
  return useAnimatedStyle(() => ({
    transform: [
      {rotate: withTiming(isActive.value ? '-360deg' : '0deg', {duration})},
    ],
  }));
};

export default useRotateCounterClockwise;
