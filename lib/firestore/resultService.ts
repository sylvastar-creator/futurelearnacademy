
import { db } from "../firebase";

import {
  addDoc,
  collection,
  Timestamp,
  query,
  where,
  getDocs,
} from "firebase/firestore";

// Save Exam Result
export async function saveExamResult(result: any) {
  return await addDoc(
    collection(db, "examResults"),
    {
      ...result,
      submittedAt: Timestamp.now(),
    }
  );
}

// Get One Student's Result for an Exam
export async function getStudentResults(
  studentId: string,
  examId: string
) {
  const q = query(
    collection(db, "examResults"),
    where("studentId", "==", studentId),
    where("examId", "==", examId)
  );

  const snapshot = await getDocs(q);

  if (snapshot.empty) return null;

  const resultDoc = snapshot.docs[0];

  return {
    id: resultDoc.id,
    ...resultDoc.data(),
  };
}

// Get All Results of a Student
export async function getAllStudentResults(
  studentId: string
) {
  const q = query(
    collection(db, "examResults"),
    where("studentId", "==", studentId)
  );

  const snapshot = await getDocs(q);

  return snapshot.docs.map((resultDoc) => ({
    id: resultDoc.id,
    ...resultDoc.data(),
  }));
}
