import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import LoginScreen         from './screens/LoginScreen';
import WorkoutListScreen   from './screens/WorkoutListScreen';
import WorkoutDetailScreen from './screens/WorkoutDetailScreen';
import ProfileScreen       from './screens/ProfileScreen';

// ─────────────────────────────────────────────────────────────────────────────
// Navigator instances
// ─────────────────────────────────────────────────────────────────────────────
const Stack = createNativeStackNavigator();
const Tab   = createBottomTabNavigator();
const Root  = createNativeStackNavigator();

// WorkoutsStack — Stack Navigator that lives inside Tab 1.
// Handles push/pop between WorkoutList → WorkoutDetail.
function WorkoutsStack({ route }) {
  const { username } = route.params ?? {};
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle:      { backgroundColor: '#0f0f0f' },
        headerTintColor:  '#FF0000',           // back arrow and title in red
        headerTitleStyle: { fontWeight: '900', letterSpacing: 2, color: '#ffffff' },
        headerShadowVisible: false,
        contentStyle: { backgroundColor: '#0a0a0a' },
      }}
    >
      {/* Screen 1: list of workouts */}
      <Stack.Screen
        name="WorkoutList"
        component={WorkoutListScreen}
        options={{ title: 'WORKOUTS' }}
      />
      {/* Screen 2: pushed when a workout card is tapped, title comes from route param */}
      <Stack.Screen
        name="WorkoutDetail"
        component={WorkoutDetailScreen}
        options={({ route }) => ({
          title: route.params.workout.name.toUpperCase(),
        })}
      />
    </Stack.Navigator>
  );
}

// MainTabs — Bottom Tab Navigator with two tabs: Workouts and Profile.
function MainTabs({ route }) {
  const params = route.params ?? {};

  return (
    <Tab.Navigator
      screenOptions={({ route: tabRoute }) => ({
        // Pick the right Ionicons icon per tab, filled when active
        tabBarIcon: ({ focused, color, size }) => {
          const icons = {
            Workouts: focused ? 'barbell'       : 'barbell-outline',
            Profile:  focused ? 'person-circle' : 'person-circle-outline',
          };
          return <Ionicons name={icons[tabRoute.name]} size={size} color={color} />;
        },
        tabBarActiveTintColor:   '#FF0000',
        tabBarInactiveTintColor: '#444444',
        tabBarStyle: {
          backgroundColor: '#0f0f0f',
          borderTopColor:  '#1a1a1a',
          borderTopWidth:  1,
          height: 60,
          paddingBottom: 8,
        },
        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: '700',
          letterSpacing: 1,
        },
        headerShown: false,
      })}
    >
      {/* Tab 1 — Workouts (Stack Navigator inside) */}
      <Tab.Screen
        name="Workouts"
        component={WorkoutsStack}
        initialParams={params}
      />

      {/* Tab 2 — Profile */}
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        initialParams={params}
        options={{
          headerShown:      true,
          headerTitle:      'MY PROFILE',
          headerStyle:      { backgroundColor: '#0f0f0f' },
          headerTintColor:  '#FF0000',
          headerTitleStyle: { fontWeight: '900', letterSpacing: 3, color: '#ffffff' },
          headerShadowVisible: false,
        }}
      />
    </Tab.Navigator>
  );
}

// Root Navigator — acts as a Switch Navigator.
// No header shown, and Login is replaced (not pushed) on login,
// so the user cannot swipe back to the login screen.
export default function App() {
  return (
    <NavigationContainer>
      <Root.Navigator screenOptions={{ headerShown: false }}>
        <Root.Screen name="Login" component={LoginScreen} />
        <Root.Screen name="Main"  component={MainTabs}   />
      </Root.Navigator>
    </NavigationContainer>
  );
}
