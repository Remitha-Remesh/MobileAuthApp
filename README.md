Mobile Authentication Application

Project Overview

This project is a React Native mobile authentication application developed using Expo.

It integrates with the Innovaltair authentication APIs and supports user registration, login, profile management, email OTP verification and logout.

Technologies Used

- React Native
- Expo
- JavaScript
- Axios
- React Navigation
- Expo SecureStore
- REST APIs

How to Run the Project Locally

1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

2. Open the project folder

```bash
cd MobileAuthApp
```

3. Install dependencies

```bash
npm install
```

4. Start the Expo application

```bash
npx expo start
```

5. Run on Android

- Install Expo Go on your Android phone.
- Connect your phone and computer to the same Wi-Fi network.
- Scan the QR code displayed in the terminal.
- Open the application in Expo Go.

API Configuration

The application connects to the following API base URL:

```text
https://api.server1.innovaltair.com/api/app-auth/HIRING
```

Axios is configured in:

`src/api/apiClient.js`

Token Storage

Authentication tokens are stored securely using Expo SecureStore.

Implementation:

`src/storage/tokenStorage.js`

The application uses:

- `access_token`
- `refresh_token`

Tokens are saved after successful authentication and cleared during logout.

The access token is attached to authenticated API requests using an Axios request interceptor.

An Axios response interceptor handles access-token refresh when supported by the backend.

Authentication State and Navigation

Authentication state is managed using React Context.

Implementation:

`src/context/AuthContext.js`

The AuthContext manages:

- User information
- Signup
- Login
- Profile retrieval
- Logout
- Email OTP verification
- Profile name updates
- Authentication session checking

React Navigation is used for screen navigation.

Implementation:

`src/navigation/AppNavigator.js`

The application displays:

- Splash Screen
- Sign Up Screen
- Sign In Screen
- Dashboard Screen
- Verify Email Screen
- Edit Profile Screen

Authenticated users are navigated to the Dashboard. Unauthenticated users are shown the authentication screens.

Features Implemented

Core Features

- User Registration
- User Login
- Secure Token Storage
- Get User Profile
- Automatic Token Refresh handling
- Logout
- Session Persistence

Bonus Features

- Email OTP Sending
- Email OTP Verification
- Edit Profile Name

Trade-offs and Notes

- Expo SecureStore is used instead of plain AsyncStorage for sensitive authentication tokens.
- Authentication state is maintained using React Context.
- Axios interceptors centralize token attachment and refresh handling.
- Refresh-token handling depends on the backend returning a valid refresh token. During API testing, the login response returned an access token without a refresh token, so this backend behavior requires confirmation.
- API behavior may depend on the server-side session and token revocation implementation.

Author

Remitha Remesh