import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function LoginScreen({ navigation }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError]       = useState('');

  const handleLogin = () => {
    if (username.trim() === '' || password.trim() === '') {
      setError('Please enter a username and password.');
      return;
    }
    setError('');
    navigation.replace('Main', { username: username.trim() });
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      {/* Top red accent bar */}
      <View style={styles.topBar} />

      <View style={styles.inner}>

        {/* Main icon with glowing red ring */}
        <View style={styles.iconRing}>
          <Ionicons name="fitness" size={60} color="#FF0000" />
        </View>

        {/* Small decorative icons */}
        <View style={styles.decorRow}>
          <Ionicons name="barbell-outline" size={22} color="#444" />
          <View style={styles.dividerDot} />
          <Ionicons name="flame-outline" size={22} color="#444" />
          <View style={styles.dividerDot} />
          <Ionicons name="trophy-outline" size={22} color="#444" />
        </View>

        <Text style={styles.title}>FITTRACK</Text>
        <Text style={styles.subtitle}>YOUR PERSONAL FITNESS COMPANION</Text>

        {/* Red divider line */}
        <View style={styles.redLine} />

        <TextInput
          style={styles.input}
          placeholder="Username"
          placeholderTextColor="#555"
          value={username}
          onChangeText={setUsername}
          autoCapitalize="none"
        />

        <TextInput
          style={styles.input}
          placeholder="Password"
          placeholderTextColor="#555"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        {error ? (
          <View style={styles.errorBox}>
            <Ionicons name="alert-circle" size={16} color="#FF0000" />
            <Text style={styles.error}>{error}</Text>
          </View>
        ) : null}

        <TouchableOpacity style={styles.button} onPress={handleLogin} activeOpacity={0.85}>
          <Text style={styles.buttonText}>LOG IN</Text>
          <Ionicons name="arrow-forward" size={20} color="#fff" />
        </TouchableOpacity>

        <Text style={styles.footerText}>Any credentials work for this demo.</Text>
      </View>

      {/* Bottom red accent bar */}
      <View style={styles.bottomBar} />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a0a',
  },
  topBar: {
    height: 6,
    backgroundColor: '#FF0000',
  },
  bottomBar: {
    height: 6,
    backgroundColor: '#FF0000',
  },
  inner: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  iconRing: {
    width: 110,
    height: 110,
    borderRadius: 55,
    borderWidth: 3,
    borderColor: '#FF0000',
    backgroundColor: '#1a0000',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    shadowColor: '#FF0000',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 14,
    elevation: 10,
  },
  decorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 20,
  },
  dividerDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#333',
  },
  title: {
    fontSize: 38,
    fontWeight: '900',
    color: '#ffffff',
    letterSpacing: 8,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 10,
    color: '#555',
    letterSpacing: 3,
    marginBottom: 20,
    textAlign: 'center',
  },
  redLine: {
    width: 60,
    height: 3,
    backgroundColor: '#FF0000',
    marginBottom: 28,
    borderRadius: 2,
  },
  input: {
    width: '100%',
    backgroundColor: '#141414',
    borderRadius: 8,
    padding: 14,
    marginBottom: 12,
    color: '#ffffff',
    fontSize: 15,
    borderWidth: 1,
    borderColor: '#222',
    borderLeftWidth: 3,
    borderLeftColor: '#FF0000',
  },
  errorBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 10,
  },
  error: {
    color: '#FF0000',
    fontSize: 13,
  },
  button: {
    width: '100%',
    backgroundColor: '#FF0000',
    borderRadius: 8,
    paddingVertical: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    marginTop: 4,
    shadowColor: '#FF0000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 8,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '900',
    letterSpacing: 3,
  },
  footerText: {
    color: '#333',
    fontSize: 12,
    marginTop: 20,
    textAlign: 'center',
  },
});
