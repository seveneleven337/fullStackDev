"use client";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "@/firebase/firebase";
import React from "react";

export default function HomeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [user] = useAuthState(auth);
  if (!user) {
    return null;
  }
  return <div className="min-h-screen bg-gray-100 py-4">{children}</div>;
}
