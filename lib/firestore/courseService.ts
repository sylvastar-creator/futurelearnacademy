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

// Add Course
export async function addCourse(course: any) {
  return await addDoc(collection(db, "courses"), {
    ...course,
    createdAt: Timestamp.now(),
  });
}

// Get All Courses
export async function getCourses(): Promise<any[]> {
  const snapshot = await getDocs(collection(db, "courses"));

  return snapshot.docs.map((courseDoc) => ({
    id: courseDoc.id,
    ...courseDoc.data(),
  }));
}

// Get One Course
export async function getCourse(id: string): Promise<any | null> {
  const snap = await getDoc(doc(db, "courses", id));

  if (!snap.exists()) return null;

  return {
    id: snap.id,
    ...snap.data(),
  };
}

// Update Course
export async function updateCourse(id: string, data: any) {
  return await updateDoc(doc(db, "courses", id), data);
}

// Delete Course
export async function deleteCourse(id: string) {
  return await deleteDoc(doc(db, "courses", id));
}