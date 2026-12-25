import { db } from "../firebase";

import {
  collection,
  addDoc,
  getDocs,
  getDoc,
  updateDoc,
  deleteDoc,
  doc,
} from "firebase/firestore";

// Add Lesson
export async function addLesson(courseId: string, lesson: any) {
  return await addDoc(
    collection(db, "courses", courseId, "lessons"),
    lesson
  );
}

// Get All Lessons
export async function getLessons(courseId: string) {
  const snapshot = await getDocs(
    collection(db, "courses", courseId, "lessons")
  );

  const lessons = snapshot.docs.map((lesson) => ({
    id: lesson.id,
    ...lesson.data(),
  }));

  return lessons.sort(
    (a: any, b: any) => a.order - b.order
  );
}

// Get One Lesson
export async function getLesson(
  courseId: string,
  lessonId: string
) {
  const snap = await getDoc(
    doc(db, "courses", courseId, "lessons", lessonId)
  );

  if (!snap.exists()) return null;

  return {
    id: snap.id,
    ...snap.data(),
  };
}

// Update Lesson
export async function updateLesson(
  courseId: string,
  lessonId: string,
  data: any
) {
  return await updateDoc(
    doc(db, "courses", courseId, "lessons", lessonId),
    data
  );
}

// Delete Lesson
export async function deleteLesson(
  courseId: string,
  lessonId: string
) {
  return await deleteDoc(
    doc(db, "courses", courseId, "lessons", lessonId)
  );
}