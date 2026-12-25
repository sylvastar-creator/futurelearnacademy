import { auth } from "../firebase";

export async function getIdToken() {
  if (!auth.currentUser) return null;

  return await auth.currentUser.getIdToken();
}

export async function refreshToken() {
  if (!auth.currentUser) return null;

  return await auth.currentUser.getIdToken(true);
}