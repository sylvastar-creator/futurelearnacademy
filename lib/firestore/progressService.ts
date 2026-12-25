
import { db } from "../firebase";

import {
  collection,
  addDoc,
  query,
  where,
  getDocs,
  updateDoc,
  doc,
  serverTimestamp,
  setDoc,
  getDoc,
} from "firebase/firestore";

const PROGRESS_COLLECTION = "progress";
const RESUME_COLLECTION = "resumeLessons";

// SAVE LESSON PROGRESS
export async function saveLessonProgress(
  uid: string,
  courseId: string,
  lessonId: string
) {
  const q = query(
    collection(db, PROGRESS_COLLECTION),
    where("uid", "==", uid),
    where("courseId", "==", courseId),
    where("lessonId", "==", lessonId)
  );

  const snapshot = await getDocs(q);

  if (!snapshot.empty) {
    const existingDoc = snapshot.docs[0];

    await updateDoc(existingDoc.ref, {
      completed: true,
      updatedAt: serverTimestamp(),
    });

    return existingDoc.id;
  }

  const result = await addDoc(
    collection(db, PROGRESS_COLLECTION),
    {
      uid,
      courseId,
      lessonId,
      completed: true,
      completedAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    }
  );

  return result.id;
}

// GET COMPLETED LESSON IDS
export async function getCompletedLessons(
  uid: string,
  courseId: string
): Promise<string[]> {
  const q = query(
    collection(db, PROGRESS_COLLECTION),
    where("uid", "==", uid),
    where("courseId", "==", courseId),
    where("completed", "==", true)
  );

  const snapshot = await getDocs(q);

  return snapshot.docs.map(
    (progressDoc) => progressDoc.data().lessonId as string
  );
}

// SAVE RESUME LESSON
export async function saveResumeLesson(
  uid: string,
  courseId: string,
  lessonId: string
) {
  const resumeId = `${uid}_${courseId}`;

  await setDoc(
    doc(db, RESUME_COLLECTION, resumeId),
    {
      uid,
      courseId,
      lessonId,
      updatedAt: serverTimestamp(),
    },
    { merge: true }
  );

  return resumeId;
}

// GET RESUME LESSON ID
export async function getResumeLesson(
  uid: string,
  courseId: string
): Promise<string | null> {
  const resumeId = `${uid}_${courseId}`;

  const snapshot = await getDoc(
    doc(db, RESUME_COLLECTION, resumeId)
  );

  if (!snapshot.exists()) {
    return null;
  }

  return snapshot.data().lessonId ?? null;
}

// GET ALL COURSE PROGRESS RECORDS
export async function getCourseProgress(
  uid: string,
  courseId: string
) {
  const q = query(
    collection(db, PROGRESS_COLLECTION),
    where("uid", "==", uid),
    where("courseId", "==", courseId)
  );

  const snapshot = await getDocs(q);

  return snapshot.docs.map((progressDoc) => ({
    id: progressDoc.id,
    ...progressDoc.data(),
  }));
}

// UPDATE EXISTING PROGRESS RECORD
export async function updateProgress(
  id: string,
  data: any
) {
  await updateDoc(
    doc(db, PROGRESS_COLLECTION, id),
    {
      ...data,
      updatedAt: serverTimestamp(),
    }
  );
}
