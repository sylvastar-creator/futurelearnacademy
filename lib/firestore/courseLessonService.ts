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

orderBy,

Timestamp,

} from "firebase/firestore";

const lessonCollection =
collection(db, "courseLessons");

// Create Lesson

export async function createLesson(data: any) {

  return await addDoc(

    lessonCollection,

    {

      ...data,

      createdAt: Timestamp.now(),

      updatedAt: Timestamp.now(),

    }

  );

}

// Get Lessons by Section

export async function getLessons(
  sectionId: string
): Promise<any[]> {

  const q = query(

    lessonCollection,

    where("sectionId", "==", sectionId),

    orderBy("order")

  );

  const snapshot = await getDocs(q);

  return snapshot.docs.map((doc) => ({

    id: doc.id,

    ...doc.data(),

  }));

}

// Get Lesson
export async function getLesson(
  id: string
): Promise<any | null> {

  const snap = await getDoc(

    doc(db, "courseLessons", id)

  );

  if (!snap.exists()) return null;

  return {

    id: snap.id,

    ...snap.data(),

  };

}

// Update Lesson

export async function updateLesson(

  id: string,

  data: any

) {

  return await updateDoc(

    doc(db, "courseLessons", id),

    {

      ...data,

      updatedAt: Timestamp.now(),

    }

  );

}

// Delete Lesson

export async function deleteLesson(id: string) {

  return await deleteDoc(

    doc(db, "courseLessons", id)

  );

}

// Get Lessons of a Course

export async function getCourseLessons(
  courseId: string
): Promise<any[]> {

  const q = query(

    lessonCollection,

    where("courseId", "==", courseId),

    orderBy("order")

  );

  const snapshot = await getDocs(q);

  return snapshot.docs.map((doc) => ({

    id: doc.id,

    ...doc.data(),

  }));

}

// Publish Lesson

export async function publishLesson(id: string) {

  return updateLesson(id, {

    published: true,

  });

}

// Unpublish Lesson

export async function unpublishLesson(id: string) {

  return updateLesson(id, {

    published: false,

  });

}