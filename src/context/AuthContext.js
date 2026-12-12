
import React, {
  createContext,
  useContext,
  useState,
  useEffect,
} from 'react';

import apiClient from '../api/apiClient';

import {
  saveTokens,
  getAccessToken,
  getRefreshToken,
  clearTokens,
} from '../storage/tokenStorage';

// Create authentication context
const AuthContext = createContext(null);

// Auth Provider
export const AuthProvider = ({ children }) => {

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fetch actual user profile
  const fetchProfile = async () => {
    try {
      console.log('Fetching user profile: GET /me');

      const response = await apiClient.get('/me');

      console.log('Profile fetched successfully.');

      const profile = response.data.user || response.data;

      setUser(profile);

      console.log('Name:', profile.name);
      console.log('Email:', profile.email);
      console.log('Email Verified:', profile.email_verified);

      return profile;

    } catch (error) {
      console.log('GET /me FAILED');
      console.log('Status:', error.response?.status);
      console.log('Response:', error.response?.data);
      console.log('Message:', error.message);

      throw error;
    }
  };

  // User Sign Up
  const signUp = async (name, email, password) => {
    try {
      console.log('Starting signup request...');

      const response = await apiClient.post('/signup', {
        name,
        email,
        password,
      });

      const accessToken = response.data.access_token;
      const refreshToken = response.data.refresh_token;

      if (!accessToken || !refreshToken) {
        throw new Error('Authentication tokens not received.');
      }

      await saveTokens(accessToken, refreshToken);

      await fetchProfile();

      console.log('SIGNUP FLOW COMPLETED');

    } catch (error) {
      console.log('SIGNUP FLOW FAILED:', error.message);
      throw error;
    }
  };

  // User Sign In
  const signIn = async (email, password) => {
    try {
      console.log('Starting login request...');

      const response = await apiClient.post('/login', {
        identifier: email,
        password,
      });

      const accessToken = response.data.access_token;
      const refreshToken = response.data.refresh_token;

      if (!accessToken || !refreshToken) {
        throw new Error('Authentication tokens not received.');
      }

      await saveTokens(accessToken, refreshToken);

      await fetchProfile();

      console.log('LOGIN FLOW COMPLETED');

    } catch (error) {
      console.log('LOGIN FLOW FAILED:', error.message);
      throw error;
    }
  };

  // Send Email OTP
  const sendEmailOTP = async () => {
    try {
      if (!user?.email) {
        throw new Error('User email not available.');
      }

      console.log('Sending Email OTP...');

      const response = await apiClient.post('/send-otp', {
        channel: 'email',
        identifier: user.email,
        purpose: 'verify',
      });

      console.log('EMAIL OTP SENT SUCCESSFULLY');

      return response.data;

    } catch (error) {
      console.log('SEND OTP FAILED:', error.response?.data || error.message);
      throw error;
    }
  };

  // Verify Email OTP
  const verifyEmailOTP = async (otp) => {
    try {
      if (!user?.email) {
        throw new Error('User email not available.');
      }

      if (!otp || !/^\d{6}$/.test(otp.trim())) {
        throw new Error('Please enter a valid 6-digit OTP.');
      }

      console.log('Verifying Email OTP...');

      const response = await apiClient.post('/verify-otp', {
        channel: 'email',
        identifier: user.email,
        otp: otp.trim(),
        purpose: 'verify',
      });

      console.log('EMAIL OTP VERIFIED');

      // Refresh profile to get updated email_verified status
      await fetchProfile();

      return response.data;

    } catch (error) {
      console.log('VERIFY OTP FAILED:', error.response?.data || error.message);
      throw error;
    }
  };

  // Update Current User Profile
  const updateProfile = async (name) => {
    try {
      const updatedName = name.trim();

      if (!updatedName) {
        throw new Error('Name cannot be empty.');
      }

      console.log('Updating user profile...');

      const response = await apiClient.patch('/me', {
        name: updatedName,
      });

      console.log('PROFILE UPDATED SUCCESSFULLY');

      const updatedProfile = response.data.user;

      if (updatedProfile) {
        setUser(updatedProfile);
      } else {
        await fetchProfile();
      }

      return updatedProfile || response.data;

    } catch (error) {
      console.log('UPDATE PROFILE FAILED:', error.response?.data || error.message);
      throw error;
    }
  };

  // User Logout
  const signOut = async () => {
    try {
      console.log('Starting logout...');

      const refreshToken = await getRefreshToken();

      if (refreshToken) {
        await apiClient.post('/logout', {
          refresh_token: refreshToken,
        });
      }

      console.log('Logout API completed.');

    } catch (error) {
      console.log('Logout API error:', error.message);

    } finally {
      await clearTokens();
      setUser(null);

      console.log('Local session cleared.');
    }
  };

  // Check existing session when app starts
  const checkSession = async () => {
    try {
      console.log('Checking existing session...');

      const accessToken = await getAccessToken();

      if (accessToken) {
        console.log('Existing session found.');

        await fetchProfile();

        console.log('Session restored successfully.');

      } else {
        console.log('No existing session found.');
      }

    } catch (error) {
      console.log('Session validation failed:', error.message);

      await clearTokens();
      setUser(null);

    } finally {
      setLoading(false);
    }
  };

  // Run session check when app starts
  useEffect(() => {
    checkSession();
  }, []);

  // Provide authentication values to the app
  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        signUp,
        signIn,
        signOut,
        fetchProfile,

        // New Email OTP functions
        sendEmailOTP,
        verifyEmailOTP,

        // New Profile Update function
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook
export const useAuth = () => {
  return useContext(AuthContext);
};
