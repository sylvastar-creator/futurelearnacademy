import { db } from "../firebase";

import {
  doc,
  getDoc,
  setDoc,
  updateDoc,
  increment,
  Timestamp,
} from "firebase/firestore";

export async function addXP(
  studentId: string,
  xp: number
) {

  const ref = doc(db, "students", studentId);

  const snap = await getDoc(ref);

  if (!snap.exists()) {

    await setDoc(ref, {

      xp,

      level: 1,

      streak: 1,

      badges: [],

      lessonsCompleted: 0,

      quizzesCompleted: 0,

      certificates: 0,

      lastActivity: Timestamp.now(),

    });

    return;

  }

  const data: any = snap.data();

  const totalXP = (data.xp || 0) + xp;

  const level = Math.floor(totalXP / 100) + 1;

  await updateDoc(ref, {

    xp: increment(xp),

    level,

    lastActivity: Timestamp.now(),

  });

}