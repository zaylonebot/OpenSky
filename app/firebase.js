// app/firebase.ts
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: 'AIzaSyApyFNsxp-Rc_fNJWxGxS2_KY7zWG4OUGs',
  authDomain: 'opensky-3a8e0.firebaseapp.com',
  projectId: 'opensky-3a8e0',
  storageBucket: 'opensky-3a8e0.firebasestorage.app',
  messagingSenderId: '426065233621',
  appId: '1:426065233621:web:e3e82d52b01a12b6bf845c',
};

// Initialize Firebase (ONLY ONCE)
const app = initializeApp(firebaseConfig);

// 🔥 Firebase Services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;
