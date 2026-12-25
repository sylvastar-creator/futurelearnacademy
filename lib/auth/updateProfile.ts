import {
  updateProfile,
} from "firebase/auth";

import { auth } from "../firebase";

export async function updateUserProfile(
  name: string,
  photoURL?: string
) {
  if (!auth.currentUser) return;

  return await updateProfile(
    auth.currentUser,
    {
      displayName: name,
      photoURL,
    }
  );
}