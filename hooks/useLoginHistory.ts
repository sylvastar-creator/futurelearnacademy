"use client";

import { useEffect, useState } from "react";

export default function useLoginHistory() {

  const [history, setHistory] = useState<any[]>([]);

  useEffect(() => {

    setHistory([]);

  }, []);

  return history;

}