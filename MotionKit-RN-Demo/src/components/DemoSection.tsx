import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {AnimatedView} from '../motionkit';
import type {EffectHook, TriggerType} from '../motionkit';
import {Colors} from '../theme/colors';

interface DemoSectionProps {
  title: string;
  description: string;
  effect: EffectHook;
  trigger?: TriggerType;
  children?: React.ReactNode;
}

const DemoSection: React.FC<DemoSectionProps> = ({
  title,
  description,
  effect,
  trigger = 'onTap',
  children,
}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.description}>{description}</Text>
      <View style={styles.demoArea}>
        {children ? (
          children
        ) : (
          <AnimatedView effect={effect} trigger={trigger} style={styles.box}>
            <Text style={styles.boxText}>Tap Me</Text>
          </AnimatedView>
        )}
      </View>
      <Text style={styles.hint}>
        {trigger === 'onTap' ? 'Tap to animate' : 'Animates on mount'}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.card,
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 4,
  },
  description: {
    fontSize: 13,
    color: Colors.textMuted,
    marginBottom: 16,
  },
  demoArea: {
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 100,
    paddingVertical: 10,
  },
  box: {
    width: 120,
    height: 80,
    backgroundColor: Colors.primary,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  boxText: {
    color: Colors.text,
    fontSize: 15,
    fontWeight: '600',
  },
  hint: {
    fontSize: 11,
    color: Colors.textMuted,
    textAlign: 'center',
    marginTop: 8,
  },
});

export default DemoSection;
