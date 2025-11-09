// firebase.js
// Import the functions you need from the SDKs you need
/*import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD8b-0TLPgUdGrw30k_y0D4PIR9yvEU1mw",
  authDomain: "aluga0.firebaseapp.com",
  projectId: "aluga0",
  storageBucket: "aluga0.firebasestorage.app",
  messagingSenderId: "640225492097",
  appId: "1:640225492097:web:a1af2f51a6f8b8181e6180"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);*/


// firebase.ts
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Dados do seu Firebase (pegar no console → Configurações do projeto → SDK)
const firebaseConfig = {
  apiKey: "AIzaSyD8b-0TLPgUdGrw30k_y0D4PIR9yvEU1mw",
  authDomain: "aluga0.firebaseapp.com",
  projectId: "aluga0",
  storageBucket: "aluga0.firebasestorage.app",
  messagingSenderId: "640225492097",

  appId: "1:640225492097:web:a1af2f51a6f8b8181e6180"

};


const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);