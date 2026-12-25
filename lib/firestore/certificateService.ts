import { db } from "../firebase";

import {
  collection,
  addDoc,
  getDoc,
  getDocs,
  doc,
  query,
  where,
} from "firebase/firestore";

// Create Certificate
export async function createCertificate(
  certificate: any
) {
  return await addDoc(
    collection(db, "certificates"),
    certificate
  );
}

// Get One Certificate
export async function getCertificate(
  id: string
) {
  const snap = await getDoc(
    doc(db, "certificates", id)
  );

  if (!snap.exists()) return null;

  return {
    id: snap.id,
    ...snap.data(),
  };
}

// Get all certificates of one student
export async function getStudentCertificates(
  studentId: string
) {
  const q = query(
    collection(db, "certificates"),
    where("studentId", "==", studentId)
  );

  const snapshot = await getDocs(q);

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
}

// Used by Dashboard
export async function getCertificates(
  studentId: string
) {
  return await getStudentCertificates(studentId);
}

// Verify Certificate
export async function verifyCertificate(
  verificationCode: string
) {
  const q = query(
    collection(db, "certificates"),
    where(
      "verificationCode",
      "==",
      verificationCode
    )
  );

  const snapshot = await getDocs(q);

  if (snapshot.empty) return null;

  const cert = snapshot.docs[0];

  return {
    id: cert.id,
    ...cert.data(),
  };
}

// Check if certificate already exists
export async function certificateExists(
  studentId: string,
  courseId: string
) {
  const q = query(
    collection(db, "certificates"),
    where("studentId", "==", studentId),
    where("courseId", "==", courseId)
  );

  const snapshot = await getDocs(q);

  return !snapshot.empty;
}