"use client";

import { useEffect, useState } from "react";
import { auth } from "@/lib/firebase";

export default function useAuthState() {

  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {

    const unsubscribe =
      auth.onAuthStateChanged((u) => {

        setUser(u);

        setLoading(false);

      });

    return () => unsubscribe();

  }, []);

  return {
    user,
    loading,
  };

}