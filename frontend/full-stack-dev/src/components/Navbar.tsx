"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@headlessui/react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "@/firebase/firebase";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const router = useRouter();
  const [user, setUser] = useState<null | { email?: string }>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u ? { email: u.email ?? undefined } : null);
    });
    return () => unsub();
  }, []);

  const handleLogout = async () => {
    setLoading(true);
    try {
      await signOut(auth);
      await router.replace("/landing");
    } catch (err) {
      console.error("Logout error", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <nav className="fixed top-0 w-full bg-white/90 border-b border-gray-300 z-50 px-8 py-2 flex items-center justify-between backdrop-blur-sm">
        <div className="flex items-center justify-baseline gap-2">
          <Image
            src="/logoText.png"
            alt="ShelfMate inventory management dashboard"
            width={120}
            height={40}
            className="rounded-lg w-full max-w-md object-cover"
          />
        </div>

        <div className="flex items-center gap-4">
          {!user ? (
            <>
              <Link href="/login" className="inline-block">
                <button className="rounded bg-white px-4 py-2 text-sm text-black hover:bg-gray-200">
                  Login
                </button>
              </Link>

              <Link href="/register" className="inline-block">
                <button
                  className="rounded px-4 py-2 text-sm text-white hover:opacity-90"
                  style={{ backgroundColor: "#672BD9" }}
                >
                  Register
                </button>
              </Link>
            </>
          ) : (
            <div className="flex items-center gap-3">
              <span className="text-sm text-gray-700 hidden sm:inline">
                {user.email}
              </span>
              <Button
                onClick={handleLogout}
                className="rounded bg-white px-4 py-2 text-sm text-black hover:bg-gray-200"
                disabled={loading}
              >
                Logout
              </Button>
            </div>
          )}
        </div>
      </nav>
    </div>
  );
}
