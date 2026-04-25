import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const difficultyColor = {
  Easy:   '#00cc66',
  Medium: '#ffaa00',
  Hard:   '#FF0000',
};

export default function WorkoutDetailScreen({ route, navigation }) {
  // Read the workout object passed via navigation params
  const { workout } = route.params;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>

      {/* Hero block — big icon centered on dark red background */}
      <View style={styles.hero}>
        <View style={styles.heroIconRing}>
          <Ionicons name={workout.icon} size={70} color="#FF0000" />
        </View>
        {/* Decorative small icons */}
        <View style={styles.decorRow}>
          <Ionicons name="barbell-outline" size={18} color="#333" />
          <View style={styles.dot} />
          <Ionicons name="flame-outline"   size={18} color="#333" />
          <View style={styles.dot} />
          <Ionicons name="body-outline"    size={18} color="#333" />
        </View>
      </View>

      {/* Title block */}
      <Text style={styles.title}>{workout.name}</Text>
      <View style={styles.categoryRow}>
        <View style={styles.categoryBadge}>
          <Text style={styles.categoryText}>{workout.category.toUpperCase()}</Text>
        </View>
      </View>

      {/* Red divider */}
      <View style={styles.redLine} />

      {/* Stats row */}
      <View style={styles.statsRow}>
        <View style={styles.statBox}>
          <Ionicons name="time-outline" size={22} color="#FF0000" />
          <Text style={styles.statValue}>{workout.duration}</Text>
          <Text style={styles.statLabel}>Duration</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statBox}>
          <Ionicons name="flame-outline" size={22} color="#FF0000" />
          <Text style={styles.statValue}>{workout.calories}</Text>
          <Text style={styles.statLabel}>Calories</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statBox}>
          <Ionicons name="speedometer-outline" size={22} color="#FF0000" />
          <Text style={[styles.statValue, { color: difficultyColor[workout.difficulty] }]}>
            {workout.difficulty}
          </Text>
          <Text style={styles.statLabel}>Level</Text>
        </View>
      </View>

      {/* About section */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <View style={styles.sectionAccent} />
          <Text style={styles.sectionTitle}>ABOUT</Text>
        </View>
        <Text style={styles.description}>{workout.description}</Text>
      </View>

      {/* Exercises section */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <View style={styles.sectionAccent} />
          <Text style={styles.sectionTitle}>EXERCISES</Text>
        </View>
        {workout.exercises.map((ex, index) => (
          <View key={index} style={styles.exerciseRow}>
            <View style={styles.exerciseNum}>
              <Text style={styles.exerciseNumText}>{index + 1}</Text>
            </View>
            <Text style={styles.exerciseText}>{ex}</Text>
            <Ionicons name="checkmark-circle-outline" size={18} color="#333" style={{ marginLeft: 'auto' }} />
          </View>
        ))}
      </View>

      {/* Start button */}
      <TouchableOpacity style={styles.startButton} activeOpacity={0.85}>
        <Ionicons name="play" size={20} color="#fff" />
        <Text style={styles.startButtonText}>START WORKOUT</Text>
      </TouchableOpacity>

      {/* Custom back button using navigation.goBack() */}
      <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
        <Ionicons name="arrow-back-outline" size={16} color="#444" />
        <Text style={styles.backText}>Back to Workouts</Text>
      </TouchableOpacity>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a0a',
  },
  content: {
    paddingBottom: 40,
  },
  // Hero
  hero: {
    backgroundColor: '#0f0000',
    paddingVertical: 36,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#1e0000',
  },
  heroIconRing: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 3,
    borderColor: '#FF0000',
    backgroundColor: '#1a0000',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    shadowColor: '#FF0000',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.4,
    shadowRadius: 14,
    elevation: 10,
  },
  decorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  dot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#2a2a2a',
  },
  // Title
  title: {
    fontSize: 26,
    fontWeight: '900',
    color: '#ffffff',
    textAlign: 'center',
    marginTop: 20,
    paddingHorizontal: 24,
    letterSpacing: 1,
  },
  categoryRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 8,
  },
  categoryBadge: {
    backgroundColor: '#1a0000',
    borderRadius: 4,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderWidth: 1,
    borderColor: '#330000',
  },
  categoryText: {
    color: '#FF0000',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 2,
  },
  redLine: {
    width: 50,
    height: 3,
    backgroundColor: '#FF0000',
    alignSelf: 'center',
    marginVertical: 20,
    borderRadius: 2,
  },
  // Stats
  statsRow: {
    flexDirection: 'row',
    backgroundColor: '#141414',
    marginHorizontal: 20,
    borderRadius: 10,
    padding: 16,
    borderWidth: 1,
    borderColor: '#1e1e1e',
    marginBottom: 28,
  },
  statBox: {
    flex: 1,
    alignItems: 'center',
    gap: 6,
  },
  statDivider: {
    width: 1,
    backgroundColor: '#222',
  },
  statValue: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '800',
  },
  statLabel: {
    color: '#444',
    fontSize: 11,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  // Sections
  section: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 12,
  },
  sectionAccent: {
    width: 4,
    height: 16,
    backgroundColor: '#FF0000',
    borderRadius: 2,
  },
  sectionTitle: {
    color: '#ffffff',
    fontSize: 13,
    fontWeight: '900',
    letterSpacing: 3,
  },
  description: {
    color: '#888',
    fontSize: 14,
    lineHeight: 22,
  },
  exerciseRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#141414',
  },
  exerciseNum: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: '#FF0000',
    justifyContent: 'center',
    alignItems: 'center',
  },
  exerciseNumText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '900',
  },
  exerciseText: {
    color: '#cccccc',
    fontSize: 14,
  },
  // Buttons
  startButton: {
    backgroundColor: '#FF0000',
    marginHorizontal: 20,
    borderRadius: 8,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    marginBottom: 14,
    shadowColor: '#FF0000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 8,
    elevation: 8,
  },
  startButtonText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '900',
    letterSpacing: 3,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 8,
  },
  backText: {
    color: '#444',
    fontSize: 13,
  },
});
