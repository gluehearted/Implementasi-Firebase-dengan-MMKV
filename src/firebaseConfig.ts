// konfigurasi firebase
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// config dari firebase console
const firebaseConfig = {
  apiKey: "AIzaSyB4layERRhCD2a9Z_XgbyIVRUft4QYl3WY",
  authDomain: "pbpmobile-5fbf5.firebaseapp.com",
  projectId: "pbpmobile-5fbf5",
  storageBucket: "pbpmobile-5fbf5.firebasestorage.app",
  messagingSenderId: "525321428182",
  appId: "1:525321428182:web:e47366610d0b69553a3d77",
  measurementId: "G-NHK7KDTNCZ",
};

// inisialisasi firebase
const app = initializeApp(firebaseConfig);

// export auth dan firestore
export const auth = getAuth(app);
export const db = getFirestore(app);
