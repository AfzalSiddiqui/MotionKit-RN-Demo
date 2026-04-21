import React from 'react';
import {ScrollView, StyleSheet} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useFlipHorizontal, useFlipVertical} from '../motionkit';
import DemoSection from '../components/DemoSection';
import {Colors} from '../theme/colors';

const FlipScreen = () => {
  return (
    <SafeAreaView style={styles.container} edges={[]}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        <DemoSection
          title="useFlipHorizontal"
          description="3D flip around Y-axis (0° → 180°) with perspective. Duration: 600ms"
          effect={useFlipHorizontal}
          trigger="onTap"
        />
        <DemoSection
          title="useFlipVertical"
          description="3D flip around X-axis (0° → 180°) with perspective. Duration: 600ms"
          effect={useFlipVertical}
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

export default FlipScreen;
