"use client";

import useRole from "@/hooks/useRole";

export default function RoleProtected({

  role,

  children,

}: any) {

  const currentRole =
    useRole();

  if (currentRole !== role)
    return null;

  return children;

}