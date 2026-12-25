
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

import { Question } from "@/types/question";

// Shared questions collection
const questionCollection = collection(db, "questions");

// ==========================================
// EXAM QUESTIONS
// ==========================================

export async function createQuestion(data: Question) {
  return await addDoc(questionCollection, {
    ...data,
    createdAt: Timestamp.now(),
  });
}

export async function getQuestions(examId: string) {
  const q = query(
    questionCollection,
    where("examId", "==", examId)
  );

  const snapshot = await getDocs(q);

  return snapshot.docs.map((questionDoc) => ({
    id: questionDoc.id,
    ...questionDoc.data(),
  }));
}

// ==========================================
// COURSE QUIZ QUESTIONS
// ==========================================

export async function addQuestion(
  courseId: string,
  lessonId: string,
  quizId: string,
  data: any
) {
  return await addDoc(questionCollection, {
    ...data,
    courseId,
    lessonId,
    quizId,
    createdAt: Timestamp.now(),
    updatedAt: Timestamp.now(),
  });
}

// ==========================================
// GET QUESTION
// One argument: exam question
// Four arguments: course quiz question
// ==========================================

export function getQuestion(id: string): Promise<any>;

export function getQuestion(
  courseId: string,
  lessonId: string,
  quizId: string,
  questionId: string
): Promise<any>;

export async function getQuestion(
  idOrCourseId: string,
  lessonId?: string,
  quizId?: string,
  questionId?: string
) {
  const id =
    questionId || idOrCourseId;

  const questionRef = doc(
    db,
    "questions",
    id
  );

  const snapshot = await getDoc(questionRef);

  if (!snapshot.exists()) {
    return null;
  }

  const data = snapshot.data();

  // Verify that a course question belongs
  // to the requested course, lesson and quiz.
  if (lessonId && quizId && questionId) {
    if (
      data.courseId !== idOrCourseId ||
      data.lessonId !== lessonId ||
      data.quizId !== quizId
    ) {
      return null;
    }
  }

  return {
    id: snapshot.id,
    ...data,
  };
}

// ==========================================
// UPDATE QUESTION
// ==========================================

export function updateQuestion(
  id: string,
  data: Partial<Question>
): Promise<void>;

export function updateQuestion(
  courseId: string,
  lessonId: string,
  quizId: string,
  questionId: string,
  data: any
): Promise<void>;

export async function updateQuestion(
  idOrCourseId: string,
  lessonIdOrData: string | Partial<Question>,
  quizId?: string,
  questionId?: string,
  courseData?: any
) {
  const id = questionId || idOrCourseId;

  const questionRef = doc(
    db,
    "questions",
    id
  );

  const snapshot = await getDoc(questionRef);

  if (!snapshot.exists()) {
    throw new Error("Question not found.");
  }

  const existingData = snapshot.data();

  if (typeof lessonIdOrData === "string") {
    if (
      existingData.courseId !== idOrCourseId ||
      existingData.lessonId !== lessonIdOrData ||
      existingData.quizId !== quizId
    ) {
      throw new Error("Course question details do not match.");
    }

    await updateDoc(questionRef, {
      ...courseData,
      updatedAt: Timestamp.now(),
    });

    return;
  }

  await updateDoc(questionRef, {
    ...lessonIdOrData,
    updatedAt: Timestamp.now(),
  });
}

// ==========================================
// DELETE QUESTION
// ==========================================

export async function deleteQuestion(id: string) {
  return await deleteDoc(
    doc(db, "questions", id)
  );
}
