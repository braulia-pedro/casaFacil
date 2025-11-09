import { auth } from "./firebase";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "firebase/auth";

export function registrar(email, senha) {
  return createUserWithEmailAndPassword(auth, email, senha);
}

export function login(email, senha) {
  return signInWithEmailAndPassword(auth, email, senha);
}

export function logout() {
  return signOut(auth);
}

export function observarAuth(callback) {
  return onAuthStateChanged(auth, callback);
}