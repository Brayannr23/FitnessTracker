import React from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const WORKOUTS = [
  {
    id: '1',
    name: 'Morning Run',
    category: 'Cardio',
    duration: '30 min',
    calories: 320,
    difficulty: 'Medium',
    icon: 'walk',
    description:
      'A steady-paced morning run to kick-start your metabolism. Focus on maintaining an even breathing rhythm and a comfortable stride. Great for building cardiovascular endurance over time.',
    exercises: ['5 min warm-up walk', '20 min steady jog', '5 min cool-down walk'],
  },
  {
    id: '2',
    name: 'Upper Body Strength',
    category: 'Strength',
    duration: '45 min',
    calories: 280,
    difficulty: 'Hard',
    icon: 'barbell',
    description:
      'A challenging upper body session targeting chest, shoulders, back, and arms. Rest 60–90 seconds between sets for maximum hypertrophy.',
    exercises: ['Push-ups 3×12', 'Dumbbell rows 3×10', 'Shoulder press 3×10', 'Bicep curls 3×12'],
  },
  {
    id: '3',
    name: 'Yoga Flow',
    category: 'Flexibility',
    duration: '40 min',
    calories: 150,
    difficulty: 'Easy',
    icon: 'body',
    description:
      'A calming yoga flow designed to improve flexibility, reduce stress, and increase mindfulness. Perfect as a recovery session after intense training days.',
    exercises: ['Sun salutation ×5', 'Warrior sequence', 'Hip openers', 'Savasana 5 min'],
  },
  {
    id: '4',
    name: 'HIIT Blast',
    category: 'Cardio',
    duration: '25 min',
    calories: 400,
    difficulty: 'Hard',
    icon: 'flash',
    description:
      'High-intensity interval training with 40 seconds on, 20 seconds rest. Burns maximum calories in minimum time.',
    exercises: ['Burpees', 'Jump squats', 'Mountain climbers', 'High knees', 'Box jumps'],
  },
  {
    id: '5',
    name: 'Core & Abs',
    category: 'Strength',
    duration: '20 min',
    calories: 180,
    difficulty: 'Medium',
    icon: 'layers',
    description:
      'A focused core session to build stability, posture, and a strong midsection. No equipment needed.',
    exercises: ['Plank 3×45s', 'Crunches 3×20', 'Leg raises 3×15', 'Russian twists 3×20'],
  },
  {
    id: '6',
    name: 'Cycling',
    category: 'Cardio',
    duration: '60 min',
    calories: 500,
    difficulty: 'Medium',
    icon: 'bicycle',
    description:
      'A long endurance ride either outdoors or on a stationary bike. Great low-impact cardio that is easy on the joints.',
    exercises: ['10 min easy spin', '40 min moderate pace', '10 min cool-down'],
  },
];

const difficultyColor = {
  Easy:   '#00cc66',
  Medium: '#ffaa00',
  Hard:   '#FF0000',
};

// Banner shown at top of the list
function HeroBanner() {
  return (
    <View style={styles.banner}>
      <View style={styles.bannerLeft}>
        <Text style={styles.bannerTitle}>TODAY'S PLAN</Text>
        <Text style={styles.bannerSub}>Stay consistent. Stay strong.</Text>
      </View>
      <View style={styles.bannerIcons}>
        <Ionicons name="flame" size={32} color="#FF0000" />
        <Ionicons name="barbell" size={28} color="#ffffff" style={{ marginLeft: 8 }} />
      </View>
    </View>
  );
}

function WorkoutCard({ workout, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.8}>
      {/* Left red accent strip */}
      <View style={styles.cardAccent} />

      <View style={styles.cardBody}>
        <View style={styles.cardTop}>
          {/* Icon box */}
          <View style={styles.iconBox}>
            <Ionicons name={workout.icon} size={28} color="#FF0000" />
          </View>

          <View style={styles.cardInfo}>
            <Text style={styles.workoutName}>{workout.name}</Text>
            <Text style={styles.workoutMeta}>
              {workout.category} · {workout.duration}
            </Text>
          </View>

          <View style={styles.cardRight}>
            <Text style={[styles.difficulty, { color: difficultyColor[workout.difficulty] }]}>
              {workout.difficulty}
            </Text>
            <Ionicons name="chevron-forward" size={18} color="#444" />
          </View>
        </View>

        {/* Calories strip */}
        <View style={styles.calRow}>
          <Ionicons name="flame-outline" size={13} color="#FF0000" />
          <Text style={styles.calText}>{workout.calories} kcal</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

export default function WorkoutListScreen({ navigation }) {
  const handlePress = (workout) => {
    navigation.navigate('WorkoutDetail', { workout });
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={WORKOUTS}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ListHeaderComponent={<HeroBanner />}
        renderItem={({ item }) => (
          <WorkoutCard workout={item} onPress={() => handlePress(item)} />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a0a',
  },
  list: {
    padding: 16,
    paddingTop: 12,
  },
  // Hero banner
  banner: {
    backgroundColor: '#141414',
    borderRadius: 12,
    padding: 20,
    marginBottom: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderLeftWidth: 4,
    borderLeftColor: '#FF0000',
  },
  bannerLeft: {},
  bannerTitle: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: '900',
    letterSpacing: 3,
  },
  bannerSub: {
    color: '#555',
    fontSize: 12,
    marginTop: 4,
    letterSpacing: 1,
  },
  bannerIcons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  // Workout card
  card: {
    backgroundColor: '#141414',
    borderRadius: 10,
    marginBottom: 12,
    flexDirection: 'row',
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#1e1e1e',
  },
  cardAccent: {
    width: 4,
    backgroundColor: '#FF0000',
  },
  cardBody: {
    flex: 1,
    padding: 14,
  },
  cardTop: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconBox: {
    width: 48,
    height: 48,
    borderRadius: 10,
    backgroundColor: '#1a0000',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    borderWidth: 1,
    borderColor: '#330000',
  },
  cardInfo: {
    flex: 1,
  },
  workoutName: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '700',
  },
  workoutMeta: {
    color: '#555',
    fontSize: 12,
    marginTop: 3,
  },
  cardRight: {
    alignItems: 'flex-end',
    gap: 4,
  },
  difficulty: {
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  calRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 10,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#1e1e1e',
  },
  calText: {
    color: '#555',
    fontSize: 12,
  },
});
