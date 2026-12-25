import { db } from "../firebase";

import {
  collection,
  addDoc,
  query,
  where,
  getDocs,
  Timestamp,
} from "firebase/firestore";

import { ExamAttempt } from "@/types/examAttempt";

const attemptCollection = collection(db, "examAttempts");

export async function createAttempt(
  data: ExamAttempt
) {
  return await addDoc(attemptCollection, {
    ...data,
    startedAt: Timestamp.now(),
  });
}

export async function getStudentAttempt(
  studentId: string,
  examId: string
) {
  const q = query(
    attemptCollection,
    where("studentId", "==", studentId),
    where("examId", "==", examId)
  );

  const snapshot = await getDocs(q);

  if (snapshot.empty) return null;

  return {
    id: snapshot.docs[0].id,
    ...snapshot.docs[0].data(),
  };
}