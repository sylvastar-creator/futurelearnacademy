
import { db } from "../firebase";

import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  query,
  updateDoc,
  where,
  orderBy,
  Timestamp,
} from "firebase/firestore";

const COLLECTION = "courseWorkflow";

/* ==========================================
   CREATE WORKFLOW
========================================== */

export async function createWorkflow(data: any) {
  return await addDoc(collection(db, COLLECTION), {
    ...data,
    version: 1,
    createdAt: Timestamp.now(),
    updatedAt: Timestamp.now(),
  });
}

/* ==========================================
   GET WORKFLOW
========================================== */

export async function getWorkflow(
  courseId: string
): Promise<any | null> {
  const q = query(
    collection(db, COLLECTION),
    where("courseId", "==", courseId)
  );

  const snap = await getDocs(q);

  if (snap.empty) return null;

  return {
    id: snap.docs[0].id,
    ...snap.docs[0].data(),
  };
}

/* ==========================================
   GET STATUS
========================================== */

export async function getCourseStatus(courseId: string) {
  const workflow = await getWorkflow(courseId);

  return workflow?.status ?? "Draft";
}

/* ==========================================
   SUBMIT FOR REVIEW
========================================== */

export async function submitForReview(workflowId: string) {
  return await updateDoc(
    doc(db, COLLECTION, workflowId),
    {
      status: "Review",
      updatedAt: Timestamp.now(),
    }
  );
}

/* ==========================================
   APPROVE
========================================== */

export async function approveCourse(
  workflowId: string,
  adminId: string
) {
  return await updateDoc(
    doc(db, COLLECTION, workflowId),
    {
      status: "Approved",
      reviewedBy: adminId,
      updatedAt: Timestamp.now(),
    }
  );
}

/* ==========================================
   REJECT
========================================== */

export async function rejectCourse(
  workflowId: string,
  comments: string
) {
  return await updateDoc(
    doc(db, COLLECTION, workflowId),
    {
      status: "Draft",
      comments,
      updatedAt: Timestamp.now(),
    }
  );
}

/* ==========================================
   PUBLISH
========================================== */

export async function publishCourse(
  workflowId: string,
  adminId: string
) {
  return await updateDoc(
    doc(db, COLLECTION, workflowId),
    {
      status: "Published",
      publishedBy: adminId,
      publishDate: Timestamp.now(),
      updatedAt: Timestamp.now(),
    }
  );
}

/* ==========================================
   UNPUBLISH
========================================== */

export async function unpublishCourse(workflowId: string) {
  return await updateDoc(
    doc(db, COLLECTION, workflowId),
    {
      status: "Unpublished",
      updatedAt: Timestamp.now(),
    }
  );
}

/* ==========================================
   ARCHIVE
========================================== */

export async function archiveCourse(workflowId: string) {
  return await updateDoc(
    doc(db, COLLECTION, workflowId),
    {
      status: "Archived",
      archiveDate: Timestamp.now(),
      updatedAt: Timestamp.now(),
    }
  );
}

/* ==========================================
   RESTORE
========================================== */

export async function restoreCourse(workflowId: string) {
  return await updateDoc(
    doc(db, COLLECTION, workflowId),
    {
      status: "Draft",
      updatedAt: Timestamp.now(),
    }
  );
}

/* ==========================================
   SCHEDULE PUBLISH
========================================== */

export async function schedulePublish(
  workflowId: string,
  publishDate: Date
) {
  return await updateDoc(
    doc(db, COLLECTION, workflowId),
    {
      scheduledPublish: Timestamp.fromDate(publishDate),
      updatedAt: Timestamp.now(),
    }
  );
}

/* ==========================================
   SCHEDULE UNPUBLISH
========================================== */

export async function scheduleUnpublish(
  workflowId: string,
  unpublishDate: Date
) {
  return await updateDoc(
    doc(db, COLLECTION, workflowId),
    {
      scheduledUnpublish: Timestamp.fromDate(unpublishDate),
      updatedAt: Timestamp.now(),
    }
  );
}

/* ==========================================
   UPDATE VERSION
========================================== */

export async function increaseVersion(
  workflowId: string,
  currentVersion: number
) {
  return await updateDoc(
    doc(db, COLLECTION, workflowId),
    {
      version: currentVersion + 1,
      updatedAt: Timestamp.now(),
    }
  );
}

/* ==========================================
   PENDING COURSES
========================================== */

export async function getPendingCourses(): Promise<any[]> {
  const q = query(
    collection(db, COLLECTION),
    where("status", "==", "Review"),
    orderBy("createdAt", "desc")
  );

  const snap = await getDocs(q);

  return snap.docs.map((d) => ({
    id: d.id,
    ...d.data(),
  }));
}

/* ==========================================
   DRAFT COURSES
========================================== */

export async function getDraftCourses(): Promise<any[]> {
  const q = query(
    collection(db, COLLECTION),
    where("status", "==", "Draft"),
    orderBy("createdAt", "desc")
  );

  const snap = await getDocs(q);

  return snap.docs.map((d) => ({
    id: d.id,
    ...d.data(),
  }));
}

/* ==========================================
   PUBLISHED COURSES
========================================== */

export async function getPublishedCourses(): Promise<any[]> {
  const q = query(
    collection(db, COLLECTION),
    where("status", "==", "Published"),
    orderBy("publishDate", "desc")
  );

  const snap = await getDocs(q);

  return snap.docs.map((d) => ({
    id: d.id,
    ...d.data(),
  }));
}

/* ==========================================
   DELETE WORKFLOW
========================================== */

export async function deleteWorkflow(workflowId: string) {
  return await deleteDoc(
    doc(db, COLLECTION, workflowId)
  );
}
