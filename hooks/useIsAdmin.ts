"use client";

import useRole from "./useRole";

export default function useIsAdmin() {
  return useRole() === "Admin";
}