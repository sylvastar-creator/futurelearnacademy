import { db } from "../firebase";

import {
  collection,
  addDoc,
  query,
  where,
  getDocs,
  Timestamp,
} from "firebase/firestore";

import { ExamResult } from "@/types/examResult";

const resultCollection = collection(db, "examResults");

export async function saveExamResult(
  result: ExamResult
) {
  return await addDoc(resultCollection, {
    ...result,
    submittedAt: Timestamp.now(),
  });
}

export async function getStudentResult(
  studentId: string,
  examId: string
) {
  const q = query(
    resultCollection,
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

export async function getAllStudentResults(
  studentId: string
) {
  const q = query(
    resultCollection,
    where("studentId", "==", studentId)
  );

  const snapshot = await getDocs(q);

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
}