import { auth } from "../firebase";

export function isEmailVerified() {
  return auth.currentUser?.emailVerified || false;
}