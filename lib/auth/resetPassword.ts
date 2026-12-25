import {
  sendPasswordResetEmail,
} from "firebase/auth";

import { auth } from "../firebase";

export async function resetPassword(
  email: string
) {
  return await sendPasswordResetEmail(
    auth,
    email
  );
}