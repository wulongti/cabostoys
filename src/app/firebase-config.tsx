// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";
import { getAuth, GoogleAuthProvider, onAuthStateChanged  } from 'firebase/auth';
import { getFirestore, connectFirestoreEmulator } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDHADGP-m1a1rQfNmxvywI-rxX_1ijP5qY",
  authDomain: "cabos-toys.firebaseapp.com",
  databaseURL: "https://cabos-toys-default-rtdb.firebaseio.com",
  projectId: "cabos-toys",
  storageBucket: "cabos-toys.appspot.com",
  messagingSenderId: "129081877322",
  appId: "1:129081877322:web:a0b838b90d7a5bb67f57b3",
  measurementId: "G-K172YYPKN8"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = isSupported().then(yes => yes ? getAnalytics(app) : null);
export const firebaseProject = firebaseConfig.projectId; //for the rxDB use
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider;

export const db = getFirestore(app);
connectFirestoreEmulator(db, '127.0.0.1', 8080);

//to start emulator from terminal:
//firebase emulators:start --import=firebaseEmulator --export-on-exit
//or
//npm run fbstart