
import { db } from "../firebase";

import {
  collection,
  getDocs,
  query,
  where,
  addDoc,
  serverTimestamp,
  doc,
  getDoc,
} from "firebase/firestore";

// Create a new assignment for a course
export async function addAssignment(
  courseId: string,
  data: {
    title: string;
    description: string;
    dueDate: string;
  }
) {
  const assignmentRef = await addDoc(
    collection(db, "assignments"),
    {
      courseId,
      title: data.title,
      description: data.description,
      dueDate: data.dueDate,
      createdAt: serverTimestamp(),
    }
  );

  return assignmentRef.id;
}

// Get all assignments belonging to a course
export async function getAssignments(
  courseId: string
): Promise<any[]> {
  const q = query(
    collection(db, "assignments"),
    where("courseId", "==", courseId)
  );

  const snapshot = await getDocs(q);

  return snapshot.docs.map((assignmentDoc) => ({
    id: assignmentDoc.id,
    ...assignmentDoc.data(),
  }));
}

// Get one assignment by ID
export async function getAssignment(
  courseIdOrAssignmentId: string,
  assignmentId?: string
): Promise<any | null> {
  const id = assignmentId ?? courseIdOrAssignmentId;

  const assignmentRef = doc(db, "assignments", id);
  const snapshot = await getDoc(assignmentRef);

  if (!snapshot.exists()) {
    return null;
  }

  const data = snapshot.data();

  if (
    assignmentId &&
    data.courseId !== courseIdOrAssignmentId
  ) {
    return null;
  }

  return {
    id: snapshot.id,
    ...data,
  };
}

// Submit a student's assignment
export async function submitAssignment(data: any) {
  const submissionRef = await addDoc(
    collection(db, "submissions"),
    {
      ...data,
      submittedAt: serverTimestamp(),
      status: "Submitted",
      marks: 0,
      feedback: "",
    }
  );

  return submissionRef.id;
}
