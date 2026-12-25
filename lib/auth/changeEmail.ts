import {
  updateEmail,
} from "firebase/auth";

import { auth } from "../firebase";

export async function changeEmail(
  email: string
) {

  if (!auth.currentUser) return;

  return await updateEmail(
    auth.currentUser,
    email
  );

}