// Firebase Console에서 웹 앱을 만든 뒤 아래 설정값을 입력하세요.
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getAuth, GoogleAuthProvider } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAwu6CiSgcxUC4z3IKgRHUK581KKvMyYi4",
  authDomain: "gamehyeon-82b34.firebaseapp.com",
  projectId: "gamehyeon-82b34",
  storageBucket: "gamehyeon-82b34.firebasestorage.app",
  messagingSenderId: "244693003524",
  appId: "1:244693003524:web:2c6ec4982589ffd7dbf451",
  measurementId: "G-S0NN0FSVKB"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
export const db = getFirestore(app);
export const configured = !Object.values(firebaseConfig).some(v => String(v).startsWith("YOUR_"));