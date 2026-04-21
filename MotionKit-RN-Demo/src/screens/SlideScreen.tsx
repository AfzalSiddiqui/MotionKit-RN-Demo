import React from 'react';
import {ScrollView, StyleSheet} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {
  useSlideInFromLeft,
  useSlideInFromRight,
  useSlideInFromTop,
  useSlideInFromBottom,
  useSlideOutToLeft,
  useSlideOutToRight,
} from '../motionkit';
import DemoSection from '../components/DemoSection';
import {Colors} from '../theme/colors';

const SlideScreen = () => {
  return (
    <SafeAreaView style={styles.container} edges={[]}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        <DemoSection
          title="useSlideInFromLeft"
          description="Slides in from -300px left with fade-in. Duration: 500ms"
          effect={useSlideInFromLeft}
          trigger="onTap"
        />
        <DemoSection
          title="useSlideInFromRight"
          description="Slides in from +300px right with fade-in. Duration: 500ms"
          effect={useSlideInFromRight}
          trigger="onTap"
        />
        <DemoSection
          title="useSlideInFromTop"
          description="Slides in from -300px top with fade-in. Duration: 500ms"
          effect={useSlideInFromTop}
          trigger="onTap"
        />
        <DemoSection
          title="useSlideInFromBottom"
          description="Slides in from +300px bottom with fade-in. Duration: 500ms"
          effect={useSlideInFromBottom}
          trigger="onTap"
        />
        <DemoSection
          title="useSlideOutToLeft"
          description="Slides out to left with fade-out. Duration: 500ms"
          effect={useSlideOutToLeft}
          trigger="onTap"
        />
        <DemoSection
          title="useSlideOutToRight"
          description="Slides out to right with fade-out. Duration: 500ms"
          effect={useSlideOutToRight}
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

export default SlideScreen;
