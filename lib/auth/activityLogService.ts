import { db } from "../firebase";

import {
  collection,
  addDoc,
  Timestamp,
} from "firebase/firestore";

export async function saveActivity(data: any) {
  return await addDoc(
    collection(db, "activityLogs"),
    {
      ...data,
      createdAt: Timestamp.now(),
    }
  );
}