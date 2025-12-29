// Import the functions you need from the SDKs you need
import { initializeApp, getApps } from "firebase/app"
import { getAuth } from "firebase/auth"
import { initializeFirestore } from "firebase/firestore"
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyD5cMdCdr6l9NfE-Fp6ep3JEBW6R47zY6E",
  authDomain: "ictionary2-da316.firebaseapp.com",
  projectId: "ictionary2-da316",
  storageBucket: "ictionary2-da316.firebasestorage.app",
  messagingSenderId: "341574838138",
  appId: "1:341574838138:web:88728d6f57c2c01c0cd8c3",
  measurementId: "G-PS3SGTQLGH"
};

// Initialize Firebase
const app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig)

export const auth = getAuth(app)
export const db = initializeFirestore(app, {
  experimentalForceLongPolling: true,
  // useFetchStreams: false,
})

