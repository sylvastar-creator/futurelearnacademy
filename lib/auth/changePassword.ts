import {
  updatePassword,
} from "firebase/auth";

import { auth } from "../firebase";

export async function changePassword(
  password: string
) {

  if (!auth.currentUser) return;

  return await updatePassword(
    auth.currentUser,
    password
  );

}