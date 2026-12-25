"use client";

import useRole from "./useRole";

import { Permissions } from "@/lib/auth/permissions";

export default function usePermissions() {

  const role = useRole();

  return Permissions[
    role.toUpperCase() as keyof typeof Permissions
  ] || [];

}