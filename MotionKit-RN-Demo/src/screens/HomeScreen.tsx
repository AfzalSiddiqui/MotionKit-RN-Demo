import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {Colors} from '../theme/colors';

const categories = [
  {
    key: 'Fade',
    title: 'Fade',
    icon: '💫',
    count: 2,
    desc: 'FadeIn, FadeOut',
    color: '#6C63FF',
  },
  {
    key: 'Scale',
    title: 'Scale',
    icon: '🔍',
    count: 5,
    desc: 'ScaleUp, ScaleDown, Pulse, Spring, OpacityScale',
    color: '#FF6584',
  },
  {
    key: 'Rotation',
    title: 'Rotation',
    icon: '🔄',
    count: 2,
    desc: 'Clockwise, Counter-Clockwise',
    color: '#00D9FF',
  },
  {
    key: 'Slide',
    title: 'Slide',
    icon: '➡️',
    count: 6,
    desc: 'SlideIn (4 dirs), SlideOut (2 dirs)',
    color: '#4CAF50',
  },
  {
    key: 'Flip',
    title: 'Flip',
    icon: '🃏',
    count: 2,
    desc: 'FlipHorizontal, FlipVertical',
    color: '#FF9800',
  },
  {
    key: 'Motion',
    title: 'Motion',
    icon: '💥',
    count: 3,
    desc: 'Bounce, Shake, Swing',
    color: '#E91E63',
  },
  {
    key: 'Color',
    title: 'Color',
    icon: '🎨',
    count: 1,
    desc: 'ColorPulse',
    color: '#9C27B0',
  },
  {
    key: 'Advanced',
    title: 'Advanced',
    icon: '✨',
    count: 5,
    desc: 'PathMotion, Typewriter, Morph, Shimmer, Stagger',
    color: '#00BCD4',
  },
];

interface HomeScreenProps {
  navigation: any;
}

const HomeScreen: React.FC<HomeScreenProps> = ({navigation}) => {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.background} />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.logo}>MotionKit</Text>
          <Text style={styles.subtitle}>React Native Animation Library</Text>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>26 Animations</Text>
          </View>
        </View>

        <View style={styles.grid}>
          {categories.map(cat => (
            <TouchableOpacity
              key={cat.key}
              style={[styles.card, {borderColor: cat.color + '40'}]}
              activeOpacity={0.7}
              onPress={() => navigation.navigate(cat.key + 'Screen')}>
              <View
                style={[styles.iconCircle, {backgroundColor: cat.color + '20'}]}>
                <Text style={styles.icon}>{cat.icon}</Text>
              </View>
              <Text style={styles.cardTitle}>{cat.title}</Text>
              <Text style={styles.cardDesc}>{cat.desc}</Text>
              <View style={[styles.countBadge, {backgroundColor: cat.color + '30'}]}>
                <Text style={[styles.countText, {color: cat.color}]}>
                  {cat.count}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.footer}>
          Built with react-native-reanimated
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  header: {
    alignItems: 'center',
    marginBottom: 32,
    marginTop: 8,
  },
  logo: {
    fontSize: 36,
    fontWeight: '800',
    color: Colors.text,
    letterSpacing: -1,
  },
  subtitle: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginTop: 4,
  },
  badge: {
    backgroundColor: Colors.primary + '25',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
    marginTop: 12,
  },
  badgeText: {
    color: Colors.primary,
    fontSize: 13,
    fontWeight: '600',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  card: {
    width: '48%',
    backgroundColor: Colors.card,
    borderRadius: 16,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  icon: {
    fontSize: 20,
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 4,
  },
  cardDesc: {
    fontSize: 11,
    color: Colors.textMuted,
    lineHeight: 16,
    marginBottom: 10,
  },
  countBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 10,
  },
  countText: {
    fontSize: 12,
    fontWeight: '700',
  },
  footer: {
    textAlign: 'center',
    color: Colors.textMuted,
    fontSize: 12,
    marginTop: 20,
  },
});

export default HomeScreen;
