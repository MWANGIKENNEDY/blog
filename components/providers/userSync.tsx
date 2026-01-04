"use client";

import { useUser } from "@clerk/nextjs";
import { useEffect } from "react";

// Note: upsertUser moved to server-side only
// Client components should not call server actions directly in useEffect

export function UserSync({ children }: { children: React.ReactNode }) {
  const { user, isLoaded } = useUser();

  // User sync is now handled by server actions when needed
  // This component is kept for future client-side user state management

  return <>{children}</>;
}