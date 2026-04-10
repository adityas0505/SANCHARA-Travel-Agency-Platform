"use client";

import { SignIn, useUser, useRouter } from "@clerk/nextjs";
import { useEffect } from "react";

export default function AdminSignIn() {
  const { isSignedIn, user } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (isSignedIn) {
      if (user && user.publicMetadata && user.publicMetadata.role === "admin") {
        router.push("/admin");
      } else {
        alert("You are not authorized as admin.");
        router.push("/");
      }
    }
  }, [isSignedIn, user, router]);

  return <SignIn routing="path" path="/admin/signin" />;
}
