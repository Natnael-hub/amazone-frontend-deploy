import { initializeApp } from "firebase/app";
import {getAuth} from 'firebase/auth'
import  {getFirestore} from 'firebase/firestore'

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBP0acR6j1g5VaO3t8KPfE09OdnY3DBGrw",
  authDomain: "clone-fb0db.firebaseapp.com",
  projectId: "clone-fb0db",
  storageBucket: "clone-fb0db.firebasestorage.app",
  messagingSenderId: "274619624881",
  appId: "1:274619624881:web:ca3bf2bc157f212f24e190"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app)
export const db = getFirestore(app)