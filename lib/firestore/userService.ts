import { db } from "../firebase";

import {
  collection,
  doc,
  getDoc,
  setDoc,
  getDocs,
  updateDoc,
  query,
  where,
} from "firebase/firestore";

const userCollection =
  collection(db, "users");

export async function createUser(
  data: any
) {
  return await setDoc(
    doc(db, "users", data.uid),
    data
  );
}

export async function getUser(
  uid: string
) {
  const snap = await getDoc(
    doc(db, "users", uid)
  );

  if (!snap.exists()) return null;

  return {
    id: snap.id,
    ...snap.data(),
  };
}

export async function updateUser(
  uid: string,
  data: any
) {
  return await updateDoc(
    doc(db, "users", uid),
    data
  );
}

export async function getUsers() {
  const snapshot =
    await getDocs(userCollection);

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
}

export async function getUsersByRole(
  role: string
) {
  const q = query(
    userCollection,
    where("role", "==", role)
  );

  const snapshot =
    await getDocs(q);

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
}