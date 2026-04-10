"use client";

import { useUser } from "@clerk/nextjs";
import { useEffect } from "react";

export default function SyncUser() {
  const { user } = useUser();

  useEffect(() => {
    if (user) {
      console.log("SyncUser user object:", user);
      const saveUser = async () => {
        try {
          const name = user.fullName || user.firstName || "Unknown";
          const email = user.emailAddresses[0]?.emailAddress || "";
          console.log("SyncUser saving user:", { name, email });
          if (!email) {
            console.error("No email address available, skipping saveUser");
            return;
          }
          const res = await fetch("/api/users", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              name,
              email,
            }),
          });
          if (!res.ok) {
            console.error("Failed to save user info");
          }
        } catch (error) {
          console.error("Error saving user info:", error);
        }
      };
      saveUser();
    }
  }, [user]);

  return null;
}
