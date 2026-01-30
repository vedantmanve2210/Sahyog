"use client";

import { AuthProvider } from "@/lib/auth-context";

export function AuthProviderWrapper({ children }) {
  return <AuthProvider>{children}</AuthProvider>;
}
