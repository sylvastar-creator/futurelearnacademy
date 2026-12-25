import { db } from "../firebase";
import {
  collection,
  addDoc,
  getDocs,
  getDoc,
  updateDoc,
  deleteDoc,
  doc,
  Timestamp,
} from "firebase/firestore";

import { Exam } from "@/types/exam";

const examCollection = collection(db, "exams");

export async function createExam(data: Exam) {
  return await addDoc(examCollection, {
    ...data,
    createdAt: Timestamp.now(),
    updatedAt: Timestamp.now(),
  });
}

export async function getExams() {
  const snapshot = await getDocs(examCollection);

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
}

export async function getExam(id: string) {
  const snap = await getDoc(doc(db, "exams", id));

  if (!snap.exists()) return null;

  return {
    id: snap.id,
    ...snap.data(),
  };
}

export async function updateExam(
  id: string,
  data: Partial<Exam>
) {
  return await updateDoc(doc(db, "exams", id), {
    ...data,
    updatedAt: Timestamp.now(),
  });
}

export async function deleteExam(id: string) {
  return await deleteDoc(doc(db, "exams", id));
}