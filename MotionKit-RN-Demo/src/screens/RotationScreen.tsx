import React from 'react';
import {ScrollView, StyleSheet} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useRotateClockwise, useRotateCounterClockwise} from '../motionkit';
import DemoSection from '../components/DemoSection';
import {Colors} from '../theme/colors';

const RotationScreen = () => {
  return (
    <SafeAreaView style={styles.container} edges={[]}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        <DemoSection
          title="useRotateClockwise"
          description="Full 360° clockwise rotation. Duration: 800ms"
          effect={useRotateClockwise}
          trigger="onTap"
        />
        <DemoSection
          title="useRotateCounterClockwise"
          description="Full 360° counter-clockwise rotation. Duration: 800ms"
          effect={useRotateCounterClockwise}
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

export default RotationScreen;
