import {
  deleteUser,
} from "firebase/auth";

import { auth } from "../firebase";

export async function deleteAccount() {

  if (!auth.currentUser) return;

  return await deleteUser(
    auth.currentUser
  );

}
