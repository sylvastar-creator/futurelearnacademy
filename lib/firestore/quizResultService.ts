import { db } from "../firebase";
import {
  collection,
 addDoc,
 getDocs,
 query,
 where,
 orderBy,
 Timestamp,
} from "firebase/firestore";

export async function saveQuizResult(result: any) {
  return await addDoc(
    collection(db, "quizResults"),
    {
      ...result,
      createdAt: Timestamp.now(),
    }
  );
}

export async function getStudentResults(studentId: string) {
  const q = query(
    collection(db, "quizResults"),
    where("studentId", "==", studentId),
    orderBy("createdAt", "desc")
  );

  const snapshot = await getDocs(q);

  return snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data(),
  }));
}

export async function getCourseLeaderboard(courseId: string) {
  const q = query(
    collection(db, "quizResults"),
    where("courseId", "==", courseId)
  );

  const snapshot = await getDocs(q);

  const results = snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data(),
  }));

  const bestScores: any = {};

  results.forEach((r: any) => {
    if (
      !bestScores[r.studentId] ||
      bestScores[r.studentId].score < r.score
    ) {
      bestScores[r.studentId] = r;
    }
  });

  return Object.values(bestScores).sort(
    (a: any, b: any) => b.score - a.score
  );
}