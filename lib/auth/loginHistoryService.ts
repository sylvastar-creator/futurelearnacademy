import { db } from "../firebase";

import {
  collection,
  addDoc,
  Timestamp,
} from "firebase/firestore";

export async function saveLoginHistory(data: any) {
  return await addDoc(
    collection(db, "loginHistory"),
    {
      ...data,
      loginAt: Timestamp.now(),
    }
  );
}