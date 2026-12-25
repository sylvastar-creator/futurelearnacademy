
import { db } from "@/lib/firebase";

import {
  collection,
  doc,
  setDoc,
  getDoc,
  getDocs,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  serverTimestamp,
} from "firebase/firestore";

import { Enrollment } from "@/types/enrollment";
import { getCourse } from "@/lib/firestore/courseService";

const COLLECTION = "enrollments";

// CREATE ENROLLMENT
export async function createEnrollment(enrollment: Enrollment) {
  const ref = doc(collection(db, COLLECTION));

  await setDoc(ref, {
    ...enrollment,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });

  return ref.id;
}

// ENROLL STUDENT IN COURSE
export async function enrollCourse(
  studentId: string,
  courseId: string
) {
  try {
    const alreadyEnrolled = await isEnrolled(
      studentId,
      courseId
    );

    if (alreadyEnrolled) {
      return true;
    }

    const course = await getCourse(courseId);

    if (!course) {
      throw new Error("Course not found.");
    }

    const enrollment: Enrollment = {
      studentId,
      studentName: "",
      studentEmail: "",
      courseId,
      courseTitle: course.title || "Untitled Course",
      status: "Active",
      progress: 0,
      completedLessons: 0,
      totalLessons: 0,
      completedAssignments: 0,
      totalAssignments: 0,
      completedQuizzes: 0,
      totalQuizzes: 0,
      certificateIssued: false,
      amountPaid: 0,
      paymentStatus: "Pending",
    };

    await createEnrollment(enrollment);

    return true;
  } catch (error) {
    console.error("Course enrollment failed:", error);
    return false;
  }
}

// CHECK WHETHER STUDENT IS ENROLLED
export async function isEnrolled(
  studentId: string,
  courseId: string
) {
  const q = query(
    collection(db, COLLECTION),
    where("studentId", "==", studentId),
    where("courseId", "==", courseId),
    where("status", "==", "Active")
  );

  const snapshot = await getDocs(q);

  return !snapshot.empty;
}

// GET ONE ENROLLMENT
export async function getEnrollment(id: string) {
  const snap = await getDoc(
    doc(db, COLLECTION, id)
  );

  if (!snap.exists()) return null;

  return {
    id: snap.id,
    ...snap.data(),
  };
}

// GET ALL ENROLLMENTS
export async function getEnrollments() {
  const q = query(
    collection(db, COLLECTION),
    orderBy("createdAt", "desc")
  );

  const snap = await getDocs(q);

  return snap.docs.map((d) => ({
    id: d.id,
    ...d.data(),
  }));
}

// GET STUDENT'S ACTIVE COURSES
export async function getMyCourses(studentId: string) {
  const q = query(
    collection(db, COLLECTION),
    where("studentId", "==", studentId),
    where("status", "==", "Active")
  );

  const snap = await getDocs(q);

  return snap.docs.map((d) => ({
    id: d.id,
    ...d.data(),
  }));
}

// UPDATE ENROLLMENT
export async function updateEnrollment(
  id: string,
  data: Partial<Enrollment>
) {
  await updateDoc(
    doc(db, COLLECTION, id),
    {
      ...data,
      updatedAt: serverTimestamp(),
    }
  );
}

// DELETE ENROLLMENT
export async function deleteEnrollment(id: string) {
  await deleteDoc(
    doc(db, COLLECTION, id)
  );
}
