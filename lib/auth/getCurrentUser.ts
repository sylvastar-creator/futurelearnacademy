import { auth } from "../firebase";

export function getCurrentUser() {
  return auth.currentUser;
}