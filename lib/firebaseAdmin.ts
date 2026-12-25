import "server-only";

import { initializeApp, getApp, getApps, cert } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import { getFirestore } from "firebase-admin/firestore";

import fs from "node:fs";
import path from "node:path";

function getServiceAccount() {
  const envAccount = process.env.FIREBASE_SERVICE_ACCOUNT_JSON;

  if (envAccount) {
    try {
      return JSON.parse(envAccount);
    } catch {
      throw new Error("FIREBASE_SERVICE_ACCOUNT_JSON is not valid JSON.");
    }
  }

  const serviceAccountPath = path.join(
    process.cwd(),
    "private",
    "firebase-service-account.json"
  );

  if (!fs.existsSync(serviceAccountPath)) {
    throw new Error(
      "Firebase service account is missing. Configure FIREBASE_SERVICE_ACCOUNT_JSON."
    );
  }

  return JSON.parse(fs.readFileSync(serviceAccountPath, "utf8"));
}

const serviceAccount = getServiceAccount();

const adminApp = getApps().length
  ? getApp()
  : initializeApp({
      credential: cert(serviceAccount),
      projectId: serviceAccount.project_id || "future-learn-academy",
    });

export const adminAuth = getAuth(adminApp);
export const adminDb = getFirestore(adminApp);
