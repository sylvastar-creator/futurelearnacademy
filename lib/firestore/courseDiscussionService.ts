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
  increment,
  Timestamp,
} from "firebase/firestore";

const COLLECTION = "courseDiscussions";

/* =====================================================
   CREATE DISCUSSION
===================================================== */

export async function createDiscussion(data: any) {
  return await addDoc(collection(db, COLLECTION), {
    ...data,
    likes: 0,
    replies: 0,
    views: 0,
    pinned: false,
    resolved: false,
    deleted: false,
    edited: false,
    approved: true,
    createdAt: Timestamp.now(),
    updatedAt: Timestamp.now(),
  });
}

/* =====================================================
   GET SINGLE DISCUSSION
===================================================== */

export async function getDiscussion(id: string) {
  const snap = await getDoc(doc(db, COLLECTION, id));

  if (!snap.exists()) return null;

  return {
    id: snap.id,
    ...snap.data(),
  };
}

/* =====================================================
   GET LESSON DISCUSSIONS
===================================================== */

export async function getLessonDiscussions(
  lessonId: string
) {
  const q = query(
    collection(db, COLLECTION),
    where("lessonId", "==", lessonId),
    orderBy("createdAt", "asc")
  );

  const snapshot = await getDocs(q);

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
}

/* =====================================================
   GET ROOT DISCUSSIONS ONLY
===================================================== */

export async function getRootDiscussions(
  lessonId: string
) {
  const all = await getLessonDiscussions(lessonId);

  return all.filter(
    (item: any) => !item.parentId
  );
}

/* =====================================================
   GET REPLIES
===================================================== */

export async function getReplies(
  parentId: string
) {
  const q = query(
    collection(db, COLLECTION),
    where("parentId", "==", parentId),
    orderBy("createdAt", "asc")
  );

  const snapshot = await getDocs(q);

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
}

/* =====================================================
   UPDATE DISCUSSION
===================================================== */

export async function updateDiscussion(
  id: string,
  data: any
) {
  return await updateDoc(
    doc(db, COLLECTION, id),
    {
      ...data,
      edited: true,
      updatedAt: Timestamp.now(),
    }
  );
}

/* =====================================================
   DELETE DISCUSSION
===================================================== */

export async function deleteDiscussion(
  id: string
) {
  return await deleteDoc(
    doc(db, COLLECTION, id)
  );
}

/* =====================================================
   LIKE
===================================================== */

export async function likeDiscussion(
  id: string
) {
  return await updateDoc(
    doc(db, COLLECTION, id),
    {
      likes: increment(1),
    }
  );
}

/* =====================================================
   UNLIKE
===================================================== */

export async function unlikeDiscussion(
  id: string
) {
  return await updateDoc(
    doc(db, COLLECTION, id),
    {
      likes: increment(-1),
    }
  );
}

/* =====================================================
   VIEW COUNT
===================================================== */

export async function increaseViews(
  id: string
) {
  return await updateDoc(
    doc(db, COLLECTION, id),
    {
      views: increment(1),
    }
  );
}

/* =====================================================
   PIN
===================================================== */

export async function pinDiscussion(
  id: string,
  value: boolean
) {
  return await updateDoc(
    doc(db, COLLECTION, id),
    {
      pinned: value,
    }
  );
}

/* =====================================================
   RESOLVE
===================================================== */

export async function resolveDiscussion(
  id: string,
  value: boolean
) {
  return await updateDoc(
    doc(db, COLLECTION, id),
    {
      resolved: value,
    }
  );
}

/* =====================================================
   APPROVE
===================================================== */

export async function approveDiscussion(
  id: string
) {
  return await updateDoc(
    doc(db, COLLECTION, id),
    {
      approved: true,
    }
  );
}

/* =====================================================
   REJECT
===================================================== */

export async function rejectDiscussion(
  id: string
) {
  return await updateDoc(
    doc(db, COLLECTION, id),
    {
      approved: false,
    }
  );
}