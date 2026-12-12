

import * as SecureStore from 'expo-secure-store';

const ACCESS_TOKEN_KEY = 'access_token';
const REFRESH_TOKEN_KEY = 'refresh_token';

// Save both tokens securely
export const saveTokens = async (accessToken, refreshToken) => {
  try {
    if (!accessToken || !refreshToken) {
      throw new Error('Access token or refresh token is missing.');
    }

    await SecureStore.setItemAsync(
      ACCESS_TOKEN_KEY,
      accessToken
    );

    await SecureStore.setItemAsync(
      REFRESH_TOKEN_KEY,
      refreshToken
    );

    // Verify saved tokens
    const savedAccessToken =
      await SecureStore.getItemAsync(ACCESS_TOKEN_KEY);

    const savedRefreshToken =
      await SecureStore.getItemAsync(REFRESH_TOKEN_KEY);

    console.log(
      'Access token saved:',
      !!savedAccessToken
    );

    console.log(
      'Refresh token saved:',
      !!savedRefreshToken
    );

    if (!savedAccessToken || !savedRefreshToken) {
      throw new Error('Token storage verification failed.');
    }

  } catch (error) {
    console.error('Error saving tokens:', error);
    throw error;
  }
};

// Get access token
export const getAccessToken = async () => {
  const token = await SecureStore.getItemAsync(ACCESS_TOKEN_KEY);

  console.log('Access token available:', !!token);

  return token;
};

// Get refresh token
export const getRefreshToken = async () => {
  return await SecureStore.getItemAsync(REFRESH_TOKEN_KEY);
};

// Clear tokens during logout
export const clearTokens = async () => {
  await SecureStore.deleteItemAsync(ACCESS_TOKEN_KEY);
  await SecureStore.deleteItemAsync(REFRESH_TOKEN_KEY);

  console.log('All tokens cleared.');
};
