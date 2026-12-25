
import { db } from "@/lib/firebase";

import {
  collection,
  doc,
  addDoc,
  setDoc,
  updateDoc,
  getDoc,
  getDocs,
  deleteDoc,
  query,
  where,
  orderBy,
  limit,
  increment,
  serverTimestamp,
} from "firebase/firestore";

import { Student } from "@/types/student";

const COLLECTION = "students";

/* =======================================================
   CREATE STUDENT
======================================================= */

export async function createStudent(student: Student): Promise<void> {
  await setDoc(
    doc(db, COLLECTION, student.uid),
    {
      ...student,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    },
    { merge: true }
  );
}

/* =======================================================
   GET ONE STUDENT
======================================================= */

export async function getStudent(uid: string): Promise<any | null> {
  const snap = await getDoc(doc(db, COLLECTION, uid));

  if (!snap.exists()) return null;

  return {
    id: snap.id,
    ...snap.data(),
  };
}

/* =======================================================
   GET ALL STUDENTS
======================================================= */

export async function getStudents(): Promise<any[]> {
  const q = query(
    collection(db, COLLECTION),
    orderBy("fullName")
  );

  const snap = await getDocs(q);

  return snap.docs.map((d) => ({
    id: d.id,
    ...d.data(),
  }));
}

/* =======================================================
   SEARCH STUDENTS
======================================================= */

export async function searchStudents(keyword: string): Promise<any[]> {
  const students = await getStudents();
  const key = keyword.toLowerCase();

  return students.filter((student: any) => {
    return (
      student.fullName?.toLowerCase().includes(key) ||
      student.email?.toLowerCase().includes(key) ||
      student.mobile?.toLowerCase().includes(key) ||
      student.admissionNo?.toLowerCase().includes(key)
    );
  });
}

/* =======================================================
   GET STUDENT BY EMAIL
======================================================= */

export async function getStudentByEmail(
  email: string
): Promise<any | null> {
  const q = query(
    collection(db, COLLECTION),
    where("email", "==", email),
    limit(1)
  );

  const snap = await getDocs(q);

  if (snap.empty) return null;

  return {
    id: snap.docs[0].id,
    ...snap.docs[0].data(),
  };
}

/* =======================================================
   GET ACTIVE STUDENTS
======================================================= */

export async function getActiveStudents(): Promise<any[]> {
  const q = query(
    collection(db, COLLECTION),
    where("status", "==", "Active"),
    orderBy("fullName")
  );

  const snap = await getDocs(q);

  return snap.docs.map((d) => ({
    id: d.id,
    ...d.data(),
  }));
}

/* =======================================================
   GET BLOCKED STUDENTS
======================================================= */

export async function getBlockedStudents(): Promise<any[]> {
  const q = query(
    collection(db, COLLECTION),
    where("status", "==", "Blocked")
  );

  const snap = await getDocs(q);

  return snap.docs.map((d) => ({
    id: d.id,
    ...d.data(),
  }));
}

/* =======================================================
   GET INACTIVE STUDENTS
======================================================= */

export async function getInactiveStudents(): Promise<any[]> {
  const q = query(
    collection(db, COLLECTION),
    where("status", "==", "Inactive")
  );

  const snap = await getDocs(q);

  return snap.docs.map((d) => ({
    id: d.id,
    ...d.data(),
  }));
}

/* =======================================================
   UPDATE STUDENT
======================================================= */

export async function updateStudent(
  uid: string,
  data: Partial<Student>
): Promise<void> {
  await updateDoc(doc(db, COLLECTION, uid), {
    ...data,
    updatedAt: serverTimestamp(),
  });
}

/* =======================================================
   DELETE STUDENT
======================================================= */

export async function deleteStudent(uid: string): Promise<void> {
  await deleteDoc(doc(db, COLLECTION, uid));
}

/* =======================================================
   ACTIVATE STUDENT
======================================================= */

export async function activateStudent(uid: string): Promise<void> {
  await updateDoc(doc(db, COLLECTION, uid), {
    status: "Active",
    updatedAt: serverTimestamp(),
  });
}

/* =======================================================
   DEACTIVATE STUDENT
======================================================= */

export async function deactivateStudent(uid: string): Promise<void> {
  await updateDoc(doc(db, COLLECTION, uid), {
    status: "Inactive",
    updatedAt: serverTimestamp(),
  });
}

/* =======================================================
   BLOCK STUDENT
======================================================= */

export async function blockStudent(uid: string): Promise<void> {
  await updateDoc(doc(db, COLLECTION, uid), {
    status: "Blocked",
    updatedAt: serverTimestamp(),
  });
}

/* =======================================================
   UNBLOCK STUDENT
======================================================= */

export async function unblockStudent(uid: string): Promise<void> {
  await updateDoc(doc(db, COLLECTION, uid), {
    status: "Active",
    updatedAt: serverTimestamp(),
  });
}

/* =======================================================
   UPDATE LEARNING HOURS
======================================================= */

export async function updateLearningHours(
  uid: string,
  hours: number
): Promise<void> {
  await updateDoc(doc(db, COLLECTION, uid), {
    totalLearningHours: increment(hours),
    updatedAt: serverTimestamp(),
  });
}

/* =======================================================
   UPDATE COMPLETED COURSES
======================================================= */

export async function updateCompletedCourses(
  uid: string,
  count: number = 1
): Promise<void> {
  await updateDoc(doc(db, COLLECTION, uid), {
    completedCourses: increment(count),
    updatedAt: serverTimestamp(),
  });
}

/* =======================================================
   UPDATE ENROLLED COURSES
======================================================= */

export async function updateEnrolledCourses(
  uid: string,
  count: number = 1
): Promise<void> {
  await updateDoc(doc(db, COLLECTION, uid), {
    enrolledCourses: increment(count),
    updatedAt: serverTimestamp(),
  });
}

/* =======================================================
   UPDATE CERTIFICATES
======================================================= */

export async function updateCertificates(
  uid: string,
  count: number = 1
): Promise<void> {
  await updateDoc(doc(db, COLLECTION, uid), {
    certificates: increment(count),
    updatedAt: serverTimestamp(),
  });
}

/* =======================================================
   UPDATE BADGES
======================================================= */

export async function updateBadges(
  uid: string,
  count: number = 1
): Promise<void> {
  await updateDoc(doc(db, COLLECTION, uid), {
    badges: increment(count),
    updatedAt: serverTimestamp(),
  });
}

/* =======================================================
   UPDATE LAST LOGIN
======================================================= */

export async function updateLastLogin(uid: string): Promise<void> {
  await updateDoc(doc(db, COLLECTION, uid), {
    lastLogin: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
}

/* =======================================================
   UPDATE PROFILE PHOTO
======================================================= */

export async function updateProfilePhoto(
  uid: string,
  photo: string
): Promise<void> {
  await updateDoc(doc(db, COLLECTION, uid), {
    photo,
    updatedAt: serverTimestamp(),
  });
}

/* =======================================================
   UPDATE ADDRESS
======================================================= */

export async function updateAddress(
  uid: string,
  address: {
    address: string;
    city: string;
    state: string;
    country: string;
    pincode: string;
  }
): Promise<void> {
  await updateDoc(doc(db, COLLECTION, uid), {
    ...address,
    updatedAt: serverTimestamp(),
  });
}

/* =======================================================
   UPDATE PARENT DETAILS
======================================================= */

export async function updateParentDetails(
  uid: string,
  parentName: string,
  parentMobile: string,
  occupation: string
): Promise<void> {
  await updateDoc(doc(db, COLLECTION, uid), {
    parentName,
    parentMobile,
    occupation,
    updatedAt: serverTimestamp(),
  });
}

/* =======================================================
   UPDATE QUALIFICATION
======================================================= */

export async function updateQualification(
  uid: string,
  qualification: string
): Promise<void> {
  await updateDoc(doc(db, COLLECTION, uid), {
    qualification,
    updatedAt: serverTimestamp(),
  });
}

/* =======================================================
   TOTAL STUDENTS
======================================================= */

export async function getTotalStudents(): Promise<number> {
  const snap = await getDocs(collection(db, COLLECTION));
  return snap.size;
}

/* =======================================================
   DASHBOARD SUMMARY
======================================================= */

export async function getStudentDashboardSummary(): Promise<{
  total: number;
  active: number;
  inactive: number;
  blocked: number;
  certificates: number;
  badges: number;
  hours: number;
}> {
  const students = await getStudents();

  const total = students.length;

  const active = students.filter(
    (s: any) => s.status === "Active"
  ).length;

  const blocked = students.filter(
    (s: any) => s.status === "Blocked"
  ).length;

  const inactive = students.filter(
    (s: any) => s.status === "Inactive"
  ).length;

  const certificates = students.reduce(
    (sum: number, s: any) => sum + (s.certificates || 0),
    0
  );

  const badges = students.reduce(
    (sum: number, s: any) => sum + (s.badges || 0),
    0
  );

  const hours = students.reduce(
    (sum: number, s: any) => sum + (s.totalLearningHours || 0),
    0
  );

  return {
    total,
    active,
    inactive,
    blocked,
    certificates,
    badges,
    hours,
  };
}

/* =======================================================
   RECENTLY JOINED STUDENTS
======================================================= */

export async function getRecentlyJoinedStudents(
  count: number = 10
): Promise<any[]> {
  const q = query(
    collection(db, COLLECTION),
    orderBy("createdAt", "desc"),
    limit(count)
  );

  const snap = await getDocs(q);

  return snap.docs.map((d) => ({
    id: d.id,
    ...d.data(),
  }));
}

/* =======================================================
   RECENTLY ACTIVE STUDENTS
======================================================= */

export async function getRecentlyActiveStudents(
  count: number = 10
): Promise<any[]> {
  const q = query(
    collection(db, COLLECTION),
    orderBy("lastLogin", "desc"),
    limit(count)
  );

  const snap = await getDocs(q);

  return snap.docs.map((d) => ({
    id: d.id,
    ...d.data(),
  }));
}

/* =======================================================
   STUDENTS WITH CERTIFICATES
======================================================= */

export async function getStudentsWithCertificates(): Promise<any[]> {
  const students = await getStudents();

  return students.filter(
    (s: any) => (s.certificates || 0) > 0
  );
}

/* =======================================================
   STUDENTS WITHOUT COURSES
======================================================= */

export async function getStudentsWithoutCourses(): Promise<any[]> {
  const students = await getStudents();

  return students.filter(
    (s: any) => (s.enrolledCourses || 0) === 0
  );
}

/* =======================================================
   TOP STUDENTS
======================================================= */

export async function getTopStudents(
  count: number = 10
): Promise<any[]> {
  const students = await getStudents();

  return students
    .sort(
      (a: any, b: any) =>
        (b.totalLearningHours || 0) -
        (a.totalLearningHours || 0)
    )
    .slice(0, count);
}

/* =======================================================
   STUDENT ACTIVITY LOG
======================================================= */

export async function logStudentActivity(
  uid: string,
  action: string,
  description: string
): Promise<void> {
  await addDoc(
    collection(db, "studentActivityLogs"),
    {
      uid,
      action,
      description,
      createdAt: serverTimestamp(),
    }
  );
}

/* =======================================================
   SEND NOTIFICATION
======================================================= */

export async function sendStudentNotification(
  uid: string,
  title: string,
  message: string
): Promise<void> {
  await addDoc(
    collection(db, "studentNotifications"),
    {
      uid,
      title,
      message,
      read: false,
      createdAt: serverTimestamp(),
    }
  );
}

/* =======================================================
   GET NOTIFICATIONS
======================================================= */

export async function getStudentNotifications(
  uid: string
): Promise<any[]> {
  const q = query(
    collection(db, "studentNotifications"),
    where("uid", "==", uid),
    orderBy("createdAt", "desc")
  );

  const snap = await getDocs(q);

  return snap.docs.map((d) => ({
    id: d.id,
    ...d.data(),
  }));
}

/* =======================================================
   MARK NOTIFICATION AS READ
======================================================= */

export async function markNotificationRead(
  id: string
): Promise<void> {
  await updateDoc(
    doc(db, "studentNotifications", id),
    {
      read: true,
    }
  );
}
