import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyARWGvmQtJu6wJloeQzObcPWgYJVJwECeE",
  authDomain: "future-learn-academy.firebaseapp.com",
  projectId: "future-learn-academy",
  storageBucket: "future-learn-academy.firebasestorage.app",
  messagingSenderId: "491289663090",
  appId: "1:491289663090:web:3b7e2f0dd27c8176efd4eb",
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);