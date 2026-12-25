import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase";

export async function getApplications() {
  const snapshot = await getDocs(collection(db, "internshipApplications"));

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
}