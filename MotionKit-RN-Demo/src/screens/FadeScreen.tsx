import React from 'react';
import {ScrollView, StyleSheet} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useFadeIn, useFadeOut} from '../motionkit';
import DemoSection from '../components/DemoSection';
import {Colors} from '../theme/colors';

const FadeScreen = () => {
  return (
    <SafeAreaView style={styles.container} edges={[]}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        <DemoSection
          title="useFadeIn"
          description="Fades element from opacity 0 to 1. Duration: 500ms"
          effect={useFadeIn}
          trigger="onTap"
        />
        <DemoSection
          title="useFadeOut"
          description="Fades element from opacity 1 to 0. Duration: 500ms"
          effect={useFadeOut}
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

export default FadeScreen;
