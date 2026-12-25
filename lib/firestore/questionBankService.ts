import { db } from "../firebase";

import {
  collection,
  addDoc,
  getDocs,
  getDoc,
  updateDoc,
  deleteDoc,
  doc,
  query,
  where,
  Timestamp,
} from "firebase/firestore";

const bank = collection(db, "questionBank");

export async function addQuestionBankQuestion(
  data: any
) {
  return await addDoc(bank, {
    ...data,
    createdAt: Timestamp.now(),
  });
}

// Backward compatibility
export async function addQuestionBank(data: any) {
  return addQuestionBankQuestion(data);
}

export async function getQuestionBank() {
  const snapshot = await getDocs(bank);

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
}

export async function getQuestionBankBySubject(
  subject: string
) {
  const q = query(
    bank,
    where("subject", "==", subject)
  );

  const snapshot = await getDocs(q);

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
}

export async function getQuestionBankQuestion(
  id: string
) {
  const snap = await getDoc(doc(db, "questionBank", id));

  if (!snap.exists()) return null;

  return {
    id: snap.id,
    ...snap.data(),
  };
}

export async function updateQuestionBankQuestion(
  id: string,
  data: any
) {
  return await updateDoc(
    doc(db, "questionBank", id),
    data
  );
}

export async function deleteQuestionBankQuestion(
  id: string
) {
  return await deleteDoc(
    doc(db, "questionBank", id)
  );
}