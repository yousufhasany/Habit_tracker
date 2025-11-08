// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCUurxj1w2wSxDHZdkJx6jaSQ2N1Ia3mUk",
  authDomain: "smart-project-60003.firebaseapp.com",
  projectId: "smart-project-60003",
  storageBucket: "smart-project-60003.firebasestorage.app",
  messagingSenderId: "522878494617",
  appId: "1:522878494617:web:7e14b51b481374d819d508"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);