# Firebase Authentication Setup Guide

## Step 1: Create a Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project" or select an existing project
3. Follow the setup wizard

## Step 2: Enable Authentication Methods

1. In Firebase Console, go to **Authentication** > **Sign-in method**
2. Enable the following providers:
   - **Email/Password**: Enable and save
   - **Google**: Enable, add your support email, and save
   - **Phone**: Enable and save (requires reCAPTCHA setup)

## Step 3: Get Your Firebase Configuration

1. In Firebase Console, go to **Project Settings** (gear icon)
2. Scroll down to **Your apps** section
3. Click the **Web** icon (`</>`) to add a web app
4. Register your app (you can skip Firebase Hosting for now)
5. Copy the Firebase configuration object

## Step 4: Add Configuration to Your Project

1. Create a `.env.local` file in the root of your project (copy from `.env.local.example`)
2. Add your Firebase credentials:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your-api-key-here
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
NEXT_PUBLIC_FIREBASE_APP_ID=your-app-id
```

3. Replace the placeholder values with your actual Firebase config values

## Step 5: Configure Authorized Domains (for Google Sign-In)

1. In Firebase Console, go to **Authentication** > **Settings** > **Authorized domains**
2. Make sure `localhost` is listed (it should be by default)
3. Add your production domain when deploying

## Step 6: Test the Authentication

1. Restart your dev server: `pnpm dev`
2. Navigate to `/auth` page
3. Try signing up/signing in with:
   - Email and password
   - Google (will open a popup)
   - Phone number (will send SMS verification code)

## Troubleshooting

### Phone Authentication Issues
- Make sure Phone authentication is enabled in Firebase Console
- Check that your phone number format includes country code (e.g., +1234567890)
- reCAPTCHA will appear automatically for phone verification

### Google Sign-In Issues
- Ensure Google provider is enabled in Firebase Console
- Check that authorized domains include your domain
- Make sure OAuth consent screen is configured in Google Cloud Console

### Environment Variables Not Loading
- Make sure `.env.local` is in the root directory
- Restart your dev server after adding environment variables
- Variables must start with `NEXT_PUBLIC_` to be accessible in the browser
