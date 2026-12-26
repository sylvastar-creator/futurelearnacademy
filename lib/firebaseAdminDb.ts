import "server-only";

import { getFirestore } from "firebase-admin/firestore";
import { adminApp } from "@/lib/firebaseAdminApp";

export const adminDb = getFirestore(adminApp);
