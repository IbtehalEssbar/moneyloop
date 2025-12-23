"use client";

import { useEffect } from "react";
import { useUser } from "@clerk/nextjs";

export default function SyncUser() {
  const { user } = useUser();

  useEffect(() => {
     console.log("USER =", user);
    if (user) {
      fetch("/api/users/sync", { method: "POST" });
    }
  }, [user]);

  return null;
}
