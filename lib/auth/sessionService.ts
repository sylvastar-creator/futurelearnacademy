import { auth } from "../firebase";

export function getCurrentSession() {
  return auth.currentUser;
}

export function isLoggedIn() {
  return !!auth.currentUser;
}