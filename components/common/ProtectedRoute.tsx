"use client";

import { auth } from "@/lib/firebase";

export default function ProtectedRoute({
  children,
}: any) {

  if (!auth.currentUser)
    return null;

  return children;

}