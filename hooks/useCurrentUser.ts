"use client";

import {
  useEffect,
  useState,
} from "react";

import {
  auth,
} from "@/lib/firebase";

export default function useCurrentUser() {
  const [user, setUser] =
    useState<any>(null);

  useEffect(() => {

    const unsubscribe =
      auth.onAuthStateChanged((u) => {
        setUser(u);
      });

    return () => unsubscribe();

  }, []);

  return user;
}