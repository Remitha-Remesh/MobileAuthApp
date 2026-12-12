
import React, { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';

import { useAuth } from '../context/AuthContext';

export default function SignUpScreen({ navigation }) {
  const { signUp } = useAuth();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSignUp = async () => {
    // 1. Validate empty fields
    if (!name.trim() || !email.trim() || !password) {
      Alert.alert(
        'Validation Error',
        'Please fill in all fields.'
      );
      return;
    }

    // 2. Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email.trim())) {
      Alert.alert(
        'Invalid Email',
        'Please enter a valid email address.'
      );
      return;
    }

    // 3. Validate password
    if (password.length < 6) {
      Alert.alert(
        'Invalid Password',
        'Password must contain at least 6 characters.'
      );
      return;
    }

    try {
      setLoading(true);

      console.log('========== SIGNUP REQUEST ==========');
      console.log('Name:', name.trim());
      console.log('Email:', email.trim().toLowerCase());
      console.log('Sending registration request...');

      // 4. Call signup API
      await signUp(
        name.trim(),
        email.trim().toLowerCase(),
        password
      );

      console.log('Registration completed successfully.');

      // AuthContext updates the user.
      // AppNavigator automatically opens Dashboard.

    } catch (error) {
      // 5. Debug API error
      console.log('========== SIGNUP ERROR ==========');
      console.log('Error message:', error.message);
      console.log('HTTP Status:', error.response?.status);
      console.log(
        'API Response:',
        JSON.stringify(error.response?.data)
      );
      console.log('Request URL:', error.config?.url);
      console.log('==================================');

      const status = error.response?.status;
      const responseData = error.response?.data;

      let errorMessage = 'Unable to create account. Please try again.';

      if (status === 409) {
        errorMessage =
          'This email address is already registered. Please sign in or use another email.';
      } else if (status === 400 || status === 422) {
        errorMessage =
          responseData?.detail ||
          responseData?.message ||
          'Invalid registration details. Please check your information.';
      } else if (status === 401) {
        errorMessage =
          responseData?.detail ||
          'Registration was not authorized. Please check the API response.';
      } else if (status >= 500) {
        errorMessage =
          'Server error. Please try again later.';
      } else if (!error.response) {
        errorMessage =
          'Unable to connect to the server. Please check your internet connection.';
      } else {
        errorMessage =
          responseData?.detail ||
          responseData?.message ||
          error.message ||
          errorMessage;
      }

      Alert.alert('Registration Failed', errorMessage);

    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.title}>Create Account</Text>

        <Text style={styles.subtitle}>
          Register to get started
        </Text>

        {/* Full Name */}
        <Text style={styles.label}>Full Name</Text>

        <TextInput
          style={styles.input}
          placeholder="Enter your full name"
          value={name}
          onChangeText={setName}
          autoCapitalize="words"
          autoCorrect={false}
        />

        {/* Email */}
        <Text style={styles.label}>Email Address</Text>

        <TextInput
          style={styles.input}
          placeholder="Enter your email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
        />

        {/* Password */}
        <Text style={styles.label}>Password</Text>

        <TextInput
          style={styles.input}
          placeholder="Minimum 6 characters"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          autoCapitalize="none"
        />

        {/* Create Account Button */}
        <TouchableOpacity
          style={[
            styles.button,
            loading && styles.disabledButton,
          ]}
          onPress={handleSignUp}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#ffffff" />
          ) : (
            <Text style={styles.buttonText}>
              Create Account
            </Text>
          )}
        </TouchableOpacity>

        {/* Sign In Link */}
        <View style={styles.footer}>
          <Text>Already have an account? </Text>

          <TouchableOpacity
            onPress={() => navigation.navigate('SignIn')}
          >
            <Text style={styles.link}>Sign In</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f7fb',
  },

  content: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 25,
  },

  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#1e293b',
    textAlign: 'center',
  },

  subtitle: {
    fontSize: 16,
    color: '#64748b',
    textAlign: 'center',
    marginTop: 10,
    marginBottom: 35,
  },

  label: {
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 8,
    color: '#334155',
  },

  input: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 10,
    padding: 14,
    fontSize: 16,
    marginBottom: 20,
  },

  button: {
    backgroundColor: '#2563eb',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },

  disabledButton: {
    opacity: 0.6,
  },

  buttonText: {
    color: '#ffffff',
    fontSize: 17,
    fontWeight: 'bold',
  },

  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 25,
  },

  link: {
    color: '#2563eb',
    fontWeight: 'bold',
  },
});
