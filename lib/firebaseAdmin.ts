import "server-only";

import { getAuth } from "firebase-admin/auth";
import { adminApp } from "@/lib/firebaseAdminApp";
import { adminDb } from "@/lib/firebaseAdminDb";

export { adminDb };

export const adminAuth = getAuth(adminApp);
