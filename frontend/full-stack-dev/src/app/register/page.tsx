// app/register/page.tsx
"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@headlessui/react";
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  User,
} from "firebase/auth";
import { auth } from "@/firebase/firebase";

export default function RegisterPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  useEffect(() => {
    // redirect immediately if there's a current user
    if (auth.currentUser) {
      router.replace("/home");
      return;
    }
    const unsub = onAuthStateChanged(auth, (u: User | null) => {
      if (u) router.replace("/home");
    });
    return () => unsub();
  }, [router]);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      router.replace("/home");
    } catch (err) {
      console.error("Register error", err);
      // opcional: mostrar feedback al usuario
    }
  };

  return (
    <form
      onSubmit={handleRegister}
      className="flex flex-col gap-3 max-w-sm mx-auto mt-10"
    >
      <h1 className="text-2xl font-bold mb-4 text-center">Register</h1>
      <Input
        name="email"
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="p-2 border rounded focus:outline-none focus:ring-2 focus:ring-bgButton"
        required
      />
      <Input
        name="password"
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="p-2 border rounded focus:outline-none focus:ring-2 focus:ring-bgButton"
        required
      />
      <button
        type="submit"
        className="p-2 bg-bgButton text-black rounded hover:bg-bgButton/80 transition"
      >
        Register
      </button>
    </form>
  );
}
