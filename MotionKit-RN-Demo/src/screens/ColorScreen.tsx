import React from 'react';
import {ScrollView, Text, StyleSheet} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {AnimatedView, useColorPulse} from '../motionkit';
import {Colors} from '../theme/colors';

const ColorScreen = () => {
  return (
    <SafeAreaView style={styles.container} edges={[]}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        <DemoCard
          title="useColorPulse"
          description="Infinite color transition: #1976D2 (blue) ↔ #9C27B0 (purple). Duration: 1000ms per cycle"
        />
      </ScrollView>
    </SafeAreaView>
  );
};

const DemoCard: React.FC<{title: string; description: string}> = ({
  title,
  description,
}) => {
  return (
    <AnimatedView
      effect={useColorPulse}
      trigger="onTap"
      style={styles.card}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.description}>{description}</Text>
      <Text style={styles.hint}>Tap to start color animation</Text>
    </AnimatedView>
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
  card: {
    borderRadius: 16,
    padding: 24,
    minHeight: 180,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  description: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.8)',
    textAlign: 'center',
    lineHeight: 20,
  },
  hint: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.6)',
    marginTop: 16,
  },
});

export default ColorScreen;
