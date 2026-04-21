import React from 'react';
import {ScrollView, StyleSheet} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {
  useScaleUp,
  useScaleDown,
  usePulse,
  useSpringElastic,
  useOpacityScale,
} from '../motionkit';
import DemoSection from '../components/DemoSection';
import {Colors} from '../theme/colors';

const ScaleScreen = () => {
  return (
    <SafeAreaView style={styles.container} edges={[]}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        <DemoSection
          title="useScaleUp"
          description="Scales element from 0.5x to 1x. Duration: 400ms"
          effect={useScaleUp}
          trigger="onTap"
        />
        <DemoSection
          title="useScaleDown"
          description="Scales element from 1.5x down to 1x. Duration: 400ms"
          effect={useScaleDown}
          trigger="onTap"
        />
        <DemoSection
          title="usePulse"
          description="Repeating heartbeat effect: 1.0x → 1.15x → 1.0x. Infinite loop"
          effect={usePulse}
          trigger="onTap"
        />
        <DemoSection
          title="useSpringElastic"
          description="Elastic spring from 0.3x to 1x with bounce physics"
          effect={useSpringElastic}
          trigger="onTap"
        />
        <DemoSection
          title="useOpacityScale"
          description="Combined fade-in + scale-up. Opacity 0→1, Scale 0.6→1"
          effect={useOpacityScale}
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

export default ScaleScreen;
