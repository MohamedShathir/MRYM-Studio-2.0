import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Your Configuration for "mrym-studio-new"
const firebaseConfig = {
  apiKey: "AIzaSyD1UEFpffnP_J0Zq7V7xYAraoOaXIHEHyc",
  authDomain: "mrym-studio-new.firebaseapp.com",
  projectId: "mrym-studio-new",
  storageBucket: "mrym-studio-new.firebasestorage.app",
  messagingSenderId: "117201598288",
  appId: "1:117201598288:web:6681be492284f0bc3b1e55",
  measurementId: "G-F8YHL6FYY6"
};

// Initialize Firebase App
const app = initializeApp(firebaseConfig);

// Initialize and Export the Services (Crucial!)
export const auth = getAuth(app);       // For Login/Signup
export const db = getFirestore(app);    // For Saving Orders
export const storage = getStorage(app); // For Uploading Files