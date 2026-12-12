
import React, { useState } from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Alert,
  ScrollView,
} from 'react-native';

import { useAuth } from '../context/AuthContext';

export default function DashboardScreen({ navigation }) {
  const { user, signOut } = useAuth();

  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    Alert.alert(
      'Confirm Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: async () => {
            try {
              setLoggingOut(true);
              await signOut();
            } catch (error) {
              Alert.alert('Error', 'Unable to logout.');
            } finally {
              setLoggingOut(false);
            }
          },
        },
      ]
    );
  };

  if (!user) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#2563eb" />
        <Text>Loading profile...</Text>
      </View>
    );
  }

  const name = user.name || user.full_name || 'Not available';
  const email = user.email || 'Not available';
  const role = user.role || 'Not available';
  const status = user.status || 'Not available';

  const emailVerified =
    user.email_verified ??
    user.is_email_verified ??
    user.is_verified;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>Dashboard</Text>

      <Text style={styles.welcome}>
        Welcome, {name}!
      </Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>My Profile</Text>

        <View style={styles.infoRow}>
          <Text style={styles.label}>Full Name</Text>
          <Text style={styles.value}>{name}</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.label}>Email</Text>
          <Text style={styles.value}>{email}</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.label}>Role</Text>
          <Text style={styles.value}>{String(role)}</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.label}>Status</Text>
          <Text style={styles.value}>{String(status)}</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.label}>Email Verified</Text>
          <Text style={styles.value}>
            {emailVerified === true
              ? 'Verified'
              : emailVerified === false
              ? 'Not Verified'
              : 'Not available'}
          </Text>
        </View>
      </View>

      {emailVerified !== true && (
        <TouchableOpacity
          style={styles.verifyButton}
          onPress={() => navigation.navigate('VerifyEmail')}
        >
          <Text style={styles.buttonText}>Verify Email</Text>
        </TouchableOpacity>
      )}

      <TouchableOpacity
        style={styles.editButton}
        onPress={() => navigation.navigate('EditProfile')}
      >
        <Text style={styles.buttonText}>Edit Profile</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.logoutButton, loggingOut && styles.disabled]}
        onPress={handleLogout}
        disabled={loggingOut}
      >
        {loggingOut ? (
          <ActivityIndicator color="#ffffff" />
        ) : (
          <Text style={styles.buttonText}>Logout</Text>
        )}
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#f5f7fb',
    padding: 25,
    justifyContent: 'center',
  },
  heading: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#1e293b',
    textAlign: 'center',
    marginBottom: 15,
  },
  welcome: {
    fontSize: 18,
    color: '#475569',
    textAlign: 'center',
    marginBottom: 30,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 15,
    padding: 22,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 21,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#1e293b',
  },
  infoRow: {
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
    paddingVertical: 14,
  },
  label: {
    color: '#64748b',
    fontSize: 14,
    marginBottom: 5,
  },
  value: {
    color: '#1e293b',
    fontSize: 16,
    fontWeight: '600',
  },
  verifyButton: {
    backgroundColor: '#2563eb',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 25,
  },
  editButton: {
    backgroundColor: '#0f766e',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 15,
  },
  logoutButton: {
    backgroundColor: '#dc2626',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 15,
  },
  disabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 17,
    fontWeight: 'bold',
  },
});
