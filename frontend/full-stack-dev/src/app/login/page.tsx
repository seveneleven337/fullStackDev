// app/login/page.tsx
"use client";

import { auth } from "@/firebase/firebase";
import { Button, Input } from "@headlessui/react";
import { onAuthStateChanged, signInWithEmailAndPassword } from "firebase/auth";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { toast } from "sonner";

export default function LoginPage() {
  const [user, setUser] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  useEffect(() => {
    // redirect immediately if there's a current user
    if (auth.currentUser) {
      router.replace("/home");
      return;
    }
    const unsub = onAuthStateChanged(auth, u => {
      if (u) router.replace("/home");
    });
    return () => unsub();
  }, [router]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    await signInWithEmailAndPassword(auth, user, password)
      .then(() => {
        router.replace("/home");
      })
      .catch(error => {
        toast.error(error.message);
      });
  };

  return (
    <form onSubmit={handleLogin} className="flex flex-col gap-3 max-w-sm mx-auto mt-10">
      <h1 className="text-2xl font-bold mb-4 text-center">Login</h1>
      <label className="text-lg font-medium text-gray-600">User</label>
      <Input
        name="text"
        type="text"
        placeholder="User"
        value={user}
        onChange={e => setUser(e.target.value)}
        className="p-2 border rounded focus:outline-none focus:ring-2 focus:ring-bgButton"
        required
      />
      <label className="text-lg font-medium text-gray-600">Password</label>
      <Input
        name="password"
        type="password"
        placeholder="Password"
        value={password}
        onChange={e => setPassword(e.target.value)}
        className="p-2 border rounded focus:outline-none focus:ring-2 focus:ring-bgButton"
        required
      />
      <Button
        type="submit"
        className="rounded bg-button px-4 py-2 mt-4 text-sm text-white hover:bg-button/80"
      >
        Login
      </Button>
    </form>
  );
}
