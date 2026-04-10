"use client";
import { useUser } from "@clerk/nextjs";
import { useEffect } from "react";
import { useRouter } from "next/navigation"; // App Router uses 'next/navigation'

export default function AdminRedirect() {
  const { user, isLoaded } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (!isLoaded) return; // Wait for Clerk to load user
    if (user && user.publicMetadata?.role === "admin") {
      router.push("/admin");
    }
    // Optionally redirect non-admins elsewhere:
     else if (user) {
       router.push("/");
     }
  }, [user, isLoaded, router]);

  return null; // This component does not render anything
}
