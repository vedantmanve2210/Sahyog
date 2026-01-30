// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDFXwX26Yiaib810XA451nV8pA_i5Aj3PU",
  authDomain: "ngo-website-1b763.firebaseapp.com",
  projectId: "ngo-website-1b763",
  storageBucket: "ngo-website-1b763.firebasestorage.app",
  messagingSenderId: "662220827222",
  appId: "1:662220827222:web:3eabb064644097753729f7",
  measurementId: "G-E7GB1LJSK5",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = typeof window !== "undefined" ? getAnalytics(app) : null;

// Initialize Firebase Authentication (used by auth-context and auth page)
export const auth = getAuth(app);

export { analytics };
export default app;
