import React from 'react';
import {ScrollView, StyleSheet} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useBounce, useShake, useSwing} from '../motionkit';
import DemoSection from '../components/DemoSection';
import {Colors} from '../theme/colors';

const MotionScreen = () => {
  return (
    <SafeAreaView style={styles.container} edges={[]}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        <DemoSection
          title="useBounce"
          description="Spring bounce: moves up -30px and bounces back. Uses spring physics"
          effect={useBounce}
          trigger="onTap"
        />
        <DemoSection
          title="useShake"
          description="Horizontal shake: oscillates ±10px, repeats 3 times. Duration: 50ms per step"
          effect={useShake}
          trigger="onTap"
        />
        <DemoSection
          title="useSwing"
          description="Swing wobble: rotates ±15°, repeats 3 times. Duration: 150ms per step"
          effect={useSwing}
          trigger="onTap"
        />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    padding: 16,
    paddingBottom: 40,
  },
});

export default MotionScreen;
