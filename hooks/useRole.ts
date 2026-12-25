"use client";

import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "@/lib/firebase";

function normalizeRole(role: string): string {
  const normalized = role.trim().toLowerCase();

  if (normalized === "admin") return "Admin";
  if (normalized === "student") return "Student";
  if (normalized === "instructor") return "Instructor";

  return "";
}

export default function useRole(): string {
  const [role, setRole] = useState("");

  useEffect(() => {
    let live = true;

    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (!firebaseUser) {
        if (live) setRole("");
        return;
      }

      try {
        const token = await firebaseUser.getIdToken();

        const response = await fetch("/api/auth/profile", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.error || "Unable to retrieve role.");
        }

        if (live) {
          setRole(normalizeRole(result.profile?.role ?? ""));
        }
      } catch (error) {
        console.error("Unable to retrieve user role:", error);
        if (live) setRole("");
      }
    });

    return () => {
      live = false;
      unsubscribe();
    };
  }, []);

  return role;
}
