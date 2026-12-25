"use client";

import useRole from "./useRole";

export default function useIsStudent() {
  return useRole() === "Student";
}