// firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyAnJFVjAZmDN2hXlLkqchWFNAwRDf4sPhc",
  authDomain: "membership-232c5.firebaseapp.com",
  projectId: "membership-232c5",
  // <-- Correct storageBucket format: <your-project-id>.appspot.com
  storageBucket: "membership-232c5.appspot.com",
  messagingSenderId: "113260739581",
  appId: "1:113260739581:web:e49eb37b2eae0860143794",
  measurementId: "G-BSED1KKWX0",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
