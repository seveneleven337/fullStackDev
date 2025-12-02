// app/landing/layout.tsx
"use client";
import { auth } from "@/firebase/firebase";
import { useRouter } from "next/navigation";
import { ReactNode, useEffect } from "react";
import { useAuthState } from "react-firebase-hooks/auth";

export default function LandingLayout({ children }: { children: ReactNode }) {
  const [user, loading] = useAuthState(auth);
  const router = useRouter();

  useEffect(() => {
    if (!loading && user) {
      router.replace("/home");
    }
  }, [user, loading, router]);

  //TODO create loading spinner component
  if (loading) return null;
  if (user) return null;

  return <div>{children}</div>;
}
