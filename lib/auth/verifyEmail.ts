import {
  sendEmailVerification,
} from "firebase/auth";

import { auth } from "../firebase";

export async function verifyEmail() {

  if (!auth.currentUser) return;

  return await sendEmailVerification(
    auth.currentUser
  );

}