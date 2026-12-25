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

// ===========================
// Add Quiz
// ===========================

export async function addQuiz(data: any) {
  return await addDoc(collection(db, "quizzes"), {
    ...data,
    createdAt: Timestamp.now(),
  });
}

// ===========================
// Get All Quizzes
// ===========================

export async function getQuizzes() {
  const snapshot = await getDocs(collection(db, "quizzes"));

  return snapshot.docs.map((quiz) => ({
    id: quiz.id,
    ...quiz.data(),
  }));
}

// ===========================
// Get One Quiz
// ===========================

export async function getQuiz(id: string) {
  const snap = await getDoc(doc(db, "quizzes", id));

  if (!snap.exists()) return null;

  return {
    id: snap.id,
    ...snap.data(),
  };
}

// ===========================
// Update Quiz
// ===========================

export async function updateQuiz(
  id: string,
  data: any
) {
  return await updateDoc(
    doc(db, "quizzes", id),
    data
  );
}

// ===========================
// Delete Quiz
// ===========================

export async function deleteQuiz(id: string) {
  return await deleteDoc(
    doc(db, "quizzes", id)
  );
}