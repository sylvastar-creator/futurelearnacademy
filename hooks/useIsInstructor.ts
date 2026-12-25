"use client";

import useRole from "./useRole";

export default function useIsInstructor() {
  return useRole() === "Instructor";
}