
import React, { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

import { useAuth } from '../context/AuthContext';

const VerifyEmailScreen = ({ navigation }) => {

  const { user, sendEmailOTP, verifyEmailOTP } = useAuth();

  const [otp, setOtp] = useState('');
  const [sending, setSending] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [otpSent, setOtpSent] = useState(false);

  // Send OTP to registered email
  const handleSendOTP = async () => {
    try {
      setSending(true);

      const response = await sendEmailOTP();

      setOtpSent(true);

      Alert.alert(
        'OTP Sent',
        response.message || 'Verification code sent to your email.'
      );

    } catch (error) {
      Alert.alert(
        'Error',
        error.response?.data?.detail ||
        error.message ||
        'Unable to send OTP.'
      );
    } finally {
      setSending(false);
    }
  };

  // Verify entered OTP
  const handleVerifyOTP = async () => {
    if (!/^\d{6}$/.test(otp)) {
      Alert.alert('Invalid OTP', 'Please enter a valid 6-digit OTP.');
      return;
    }

    try {
      setVerifying(true);

      const response = await verifyEmailOTP(otp);

      if (response.verified === true) {
        Alert.alert(
          'Success',
          'Your email has been verified successfully!',
          [
            {
              text: 'OK',
              onPress: () => navigation.goBack(),
            },
          ]
        );
      } else {
        Alert.alert(
          'Verification',
          'The OTP response did not confirm verification. Please check your profile.'
        );
      }

    } catch (error) {
      Alert.alert(
        'Verification Failed',
        error.response?.data?.detail ||
        error.message ||
        'Invalid or expired OTP.'
      );
    } finally {
      setVerifying(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.card}>

        <Text style={styles.title}>
          Verify Your Email
        </Text>

        <Text style={styles.description}>
          We will send a verification code to:
        </Text>

        <Text style={styles.email}>
          {user?.email}
        </Text>

        <TouchableOpacity
          style={styles.sendButton}
          onPress={handleSendOTP}
          disabled={sending || verifying}
        >
          {sending ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.buttonText}>
              {otpSent ? 'Resend OTP' : 'Send OTP'}
            </Text>
          )}
        </TouchableOpacity>

        {otpSent && (
          <>
            <Text style={styles.label}>
              Enter 6-digit OTP
            </Text>

            <TextInput
              style={styles.input}
              placeholder="Enter OTP"
              keyboardType="number-pad"
              maxLength={6}
              value={otp}
              onChangeText={setOtp}
            />

            <TouchableOpacity
              style={styles.verifyButton}
              onPress={handleVerifyOTP}
              disabled={verifying || sending}
            >
              {verifying ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <Text style={styles.buttonText}>
                  Verify OTP
                </Text>
              )}
            </TouchableOpacity>
          </>
        )}

      </View>
    </KeyboardAvoidingView>
  );
};

export default VerifyEmailScreen;

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    padding: 20,
  },

  card: {
    backgroundColor: '#FFFFFF',
    padding: 25,
    borderRadius: 12,
    elevation: 3,
  },

  title: {
    fontSize: 25,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 15,
    color: '#222222',
  },

  description: {
    fontSize: 15,
    textAlign: 'center',
    color: '#666666',
  },

  email: {
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 15,
    color: '#2563EB',
  },

  label: {
    fontSize: 15,
    marginTop: 20,
    marginBottom: 8,
    color: '#333333',
  },

  input: {
    borderWidth: 1,
    borderColor: '#CCCCCC',
    borderRadius: 8,
    padding: 12,
    fontSize: 18,
    textAlign: 'center',
    letterSpacing: 8,
  },

  sendButton: {
    backgroundColor: '#2563EB',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 15,
  },

  verifyButton: {
    backgroundColor: '#16A34A',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },

});
