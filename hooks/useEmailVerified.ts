"use client";

import { auth } from "@/lib/firebase";

export default function useEmailVerified() {
  return auth.currentUser?.emailVerified || false;
}