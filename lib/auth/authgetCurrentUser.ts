import { auth } from "@/lib/firebase";

export function getCurrentUser() {
  return auth.currentUser;
}


export function getCurrentUserId() {

  return auth.currentUser?.uid || null;

}