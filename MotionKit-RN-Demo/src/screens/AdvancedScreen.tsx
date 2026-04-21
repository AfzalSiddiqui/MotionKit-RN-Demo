import React, {useState} from 'react';
import {
  ScrollView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {
  AnimatedView,
  usePathMotion,
  useMorph,
  useTypewriter,
  ShimmerView,
  StaggeredItem,
} from '../motionkit';
import {Colors} from '../theme/colors';

const AdvancedScreen = () => {
  const [staggerKey, setStaggerKey] = useState(0);
  const typedText = useTypewriter(
    'MotionKit makes animations simple and declarative in React Native!',
    40,
  );

  return (
    <SafeAreaView style={styles.container} edges={[]}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        {/* Path Motion */}
        <View style={styles.card}>
          <Text style={styles.title}>usePathMotion</Text>
          <Text style={styles.description}>
            Circular path motion using sin/cos. X: ±50px, Y: ±30px. Infinite
            loop
          </Text>
          <View style={styles.demoArea}>
            <AnimatedView
              effect={usePathMotion}
              trigger="onTap"
              style={styles.pathDot}
            />
          </View>
          <Text style={styles.hint}>Tap to start orbital motion</Text>
        </View>

        {/* Morph */}
        <View style={styles.card}>
          <Text style={styles.title}>useMorph</Text>
          <Text style={styles.description}>
            Shape morphing: borderRadius 10 (square) → 50 (circle). Duration:
            800ms
          </Text>
          <View style={styles.demoArea}>
            <AnimatedView effect={useMorph} trigger="onTap" />
          </View>
          <Text style={styles.hint}>Tap to morph shape</Text>
        </View>

        {/* Typewriter */}
        <View style={styles.card}>
          <Text style={styles.title}>useTypewriter</Text>
          <Text style={styles.description}>
            Text appears character by character. Speed: 40ms per char
          </Text>
          <View style={styles.demoArea}>
            <Text style={styles.typewriterText}>{typedText}</Text>
            <View style={styles.cursor} />
          </View>
          <Text style={styles.hint}>Auto-plays on mount</Text>
        </View>

        {/* Shimmer */}
        <View style={styles.card}>
          <Text style={styles.title}>ShimmerView</Text>
          <Text style={styles.description}>
            Skeleton loader shimmer effect. White gradient sweeps across gray
            background
          </Text>
          <View style={styles.demoArea}>
            <ShimmerView width={280} height={16} style={styles.shimmerItem} />
            <ShimmerView width={220} height={16} style={styles.shimmerItem} />
            <ShimmerView width={250} height={16} style={styles.shimmerItem} />
            <ShimmerView width={60} height={60} style={styles.shimmerCircle} />
          </View>
          <Text style={styles.hint}>Auto-plays continuously</Text>
        </View>

        {/* Staggered List */}
        <View style={styles.card}>
          <Text style={styles.title}>StaggeredItem</Text>
          <Text style={styles.description}>
            List items fade in + slide up with staggered delay. 100ms between
            items
          </Text>
          <TouchableOpacity
            style={styles.replayButton}
            onPress={() => setStaggerKey(k => k + 1)}>
            <Text style={styles.replayText}>Replay Animation</Text>
          </TouchableOpacity>
          <View key={staggerKey} style={styles.demoArea}>
            {['React Native', 'Reanimated', 'TypeScript', 'MotionKit', 'Animations'].map(
              (item, index) => (
                <StaggeredItem key={item} index={index} delay={120}>
                  <View style={styles.listItem}>
                    <View style={styles.listDot} />
                    <Text style={styles.listText}>{item}</Text>
                  </View>
                </StaggeredItem>
              ),
            )}
          </View>
        </View>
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
  card: {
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
    lineHeight: 18,
  },
  demoArea: {
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 100,
    paddingVertical: 10,
  },
  hint: {
    fontSize: 11,
    color: Colors.textMuted,
    textAlign: 'center',
    marginTop: 8,
  },
  pathDot: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.accent,
  },
  typewriterText: {
    fontSize: 16,
    color: Colors.text,
    lineHeight: 24,
    textAlign: 'center',
    paddingHorizontal: 8,
  },
  cursor: {
    width: 2,
    height: 20,
    backgroundColor: Colors.primary,
    marginTop: 4,
    opacity: 0.7,
  },
  shimmerItem: {
    marginBottom: 12,
    borderRadius: 8,
  },
  shimmerCircle: {
    borderRadius: 30,
    marginTop: 8,
  },
  replayButton: {
    backgroundColor: Colors.primary + '30',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    alignSelf: 'center',
    marginBottom: 8,
  },
  replayText: {
    color: Colors.primary,
    fontSize: 13,
    fontWeight: '600',
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surfaceLight,
    padding: 14,
    borderRadius: 10,
    marginBottom: 8,
    width: 280,
  },
  listDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.primary,
    marginRight: 12,
  },
  listText: {
    fontSize: 15,
    color: Colors.text,
    fontWeight: '500',
  },
});

export default AdvancedScreen;
