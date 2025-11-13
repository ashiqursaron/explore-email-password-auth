// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyB6Xxa1pRQCD4un7p2Xd7hW40XJTo49gr4",
  authDomain: "explore-email-password-a-ee2a7.firebaseapp.com",
  projectId: "explore-email-password-a-ee2a7",
  storageBucket: "explore-email-password-a-ee2a7.firebasestorage.app",
  messagingSenderId: "437463642485",
  appId: "1:437463642485:web:38163e6ab3f0a7248da33c"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);