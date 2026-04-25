import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const STATS = [
  { label: 'Workouts',   value: '24',  icon: 'barbell-outline' },
  { label: 'This Week',  value: '3',   icon: 'calendar-outline' },
  { label: 'Calories',   value: '6.2k', icon: 'flame-outline' },
  { label: 'Day Streak', value: '7',   icon: 'trending-up-outline' },
];

const SETTINGS = [
  { icon: 'notifications-outline', label: 'Notifications' },
  { icon: 'moon-outline',           label: 'Dark Mode' },
  { icon: 'lock-closed-outline',    label: 'Privacy' },
  { icon: 'help-circle-outline',    label: 'Help & Support' },
];

export default function ProfileScreen({ route, navigation }) {
  // Read the username passed all the way from LoginScreen via navigation params
  const username = route.params?.username ?? 'Athlete';

  const handleLogout = () => {
    // replace() means no back navigation — user must log in again
    navigation.replace('Login');
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>

      {/* Profile hero */}
      <View style={styles.hero}>
        {/* Avatar ring with person icon */}
        <View style={styles.avatarRing}>
          <Ionicons name="person" size={52} color="#FF0000" />
        </View>

        {/* Decorative fitness icons under avatar */}
        <View style={styles.decorRow}>
          <Ionicons name="fitness-outline"  size={18} color="#333" />
          <View style={styles.dot} />
          <Ionicons name="bicycle-outline"  size={18} color="#333" />
          <View style={styles.dot} />
          <Ionicons name="walk-outline"     size={18} color="#333" />
        </View>

        <Text style={styles.username}>{username.toUpperCase()}</Text>
        <View style={styles.redLine} />
        <Text style={styles.tagline}>Keep pushing your limits 💪</Text>
      </View>

      {/* Stats grid */}
      <Text style={styles.sectionLabel}>YOUR STATS</Text>
      <View style={styles.statsGrid}>
        {STATS.map((stat) => (
          <View key={stat.label} style={styles.statCard}>
            <Ionicons name={stat.icon} size={22} color="#FF0000" />
            <Text style={styles.statValue}>{stat.value}</Text>
            <Text style={styles.statLabel}>{stat.label}</Text>
          </View>
        ))}
      </View>

      {/* Weekly activity bar — purely decorative */}
      <Text style={styles.sectionLabel}>WEEKLY ACTIVITY</Text>
      <View style={styles.activityRow}>
        {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, i) => (
          <View key={i} style={styles.dayCol}>
            <View style={[styles.activityBar, { height: [40, 70, 30, 90, 60, 50, 20][i], backgroundColor: i < 5 ? '#FF0000' : '#222' }]} />
            <Text style={styles.dayLabel}>{day}</Text>
          </View>
        ))}
      </View>

      {/* Settings list */}
      <Text style={styles.sectionLabel}>SETTINGS</Text>
      <View style={styles.settingsBox}>
        {SETTINGS.map((item, index) => (
          <View
            key={item.label}
            style={[styles.settingRow, index === SETTINGS.length - 1 && { borderBottomWidth: 0 }]}
          >
            <View style={styles.settingIconBox}>
              <Ionicons name={item.icon} size={18} color="#FF0000" />
            </View>
            <Text style={styles.settingLabel}>{item.label}</Text>
            <Ionicons name="chevron-forward" size={16} color="#333" style={{ marginLeft: 'auto' }} />
          </View>
        ))}
      </View>

      {/* Logout */}
      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout} activeOpacity={0.85}>
        <Ionicons name="log-out-outline" size={20} color="#fff" />
        <Text style={styles.logoutText}>LOG OUT</Text>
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
    paddingVertical: 32,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#1e0000',
    marginBottom: 24,
  },
  avatarRing: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 3,
    borderColor: '#FF0000',
    backgroundColor: '#1a0000',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 14,
    shadowColor: '#FF0000',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 10,
  },
  decorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 14,
  },
  dot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#2a2a2a',
  },
  username: {
    fontSize: 22,
    fontWeight: '900',
    color: '#ffffff',
    letterSpacing: 4,
  },
  redLine: {
    width: 40,
    height: 3,
    backgroundColor: '#FF0000',
    marginVertical: 10,
    borderRadius: 2,
  },
  tagline: {
    color: '#444',
    fontSize: 13,
    letterSpacing: 1,
  },
  // Section label
  sectionLabel: {
    color: '#FF0000',
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 3,
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  // Stats grid
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    paddingHorizontal: 20,
    marginBottom: 28,
  },
  statCard: {
    flex: 1,
    minWidth: '44%',
    backgroundColor: '#141414',
    borderRadius: 10,
    padding: 16,
    alignItems: 'center',
    gap: 6,
    borderWidth: 1,
    borderColor: '#1e1e1e',
    borderTopWidth: 3,
    borderTopColor: '#FF0000',
  },
  statValue: {
    color: '#ffffff',
    fontSize: 22,
    fontWeight: '900',
  },
  statLabel: {
    color: '#444',
    fontSize: 11,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  // Activity bars
  activityRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    paddingHorizontal: 20,
    marginBottom: 28,
    backgroundColor: '#141414',
    marginHorizontal: 20,
    borderRadius: 10,
    padding: 16,
    borderWidth: 1,
    borderColor: '#1e1e1e',
  },
  dayCol: {
    alignItems: 'center',
    gap: 6,
    flex: 1,
  },
  activityBar: {
    width: 18,
    borderRadius: 4,
  },
  dayLabel: {
    color: '#444',
    fontSize: 11,
    fontWeight: '700',
  },
  // Settings
  settingsBox: {
    backgroundColor: '#141414',
    marginHorizontal: 20,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#1e1e1e',
    marginBottom: 24,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#1a1a1a',
  },
  settingIconBox: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: '#1a0000',
    justifyContent: 'center',
    alignItems: 'center',
  },
  settingLabel: {
    color: '#cccccc',
    fontSize: 14,
  },
  // Logout
  logoutButton: {
    backgroundColor: '#FF0000',
    marginHorizontal: 20,
    borderRadius: 8,
    paddingVertical: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    shadowColor: '#FF0000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 8,
    elevation: 8,
  },
  logoutText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '900',
    letterSpacing: 3,
  },
});
