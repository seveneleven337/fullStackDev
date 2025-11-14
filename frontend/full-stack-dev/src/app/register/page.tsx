// app/register/page.tsx
"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@headlessui/react";
import { Button } from "@headlessui/react";
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  User,
} from "firebase/auth";
import { auth } from "@/firebase/firebase";

export default function RegisterPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rePassword, setRePassword] = useState("");

  const router = useRouter();

  useEffect(() => {
    // redirect immediately if there's a current user
    if (auth.currentUser) {
      router.replace("/home");
      return;
    }
    const unSub = onAuthStateChanged(auth, (u: User | null) => {
      if (u) router.replace("/home");
    });
    return () => unSub();
  }, [router]);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      if (rePassword !== password) throw new Error("Passwords do not match");
      await createUserWithEmailAndPassword(auth, email, password);
      router.replace("/home");
    } catch (err) {
      console.error("Register error", err);
    }
  };

  return (
    <form
      onSubmit={handleRegister}
      className="flex flex-col gap-3 max-w-sm mx-auto mt-10"
    >
      <h1 className="text-2xl font-bold mb-4 text-center text-gray-600">
        Register
      </h1>
      <label className="text-lg font-medium text-gray-600">User</label>
      <Input
        name="email"
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="p-2 border rounded focus:outline-none focus:ring-2"
        required
      />
      <label className="text-lg font-medium text-gray-600">Password</label>
      <Input
        name="password"
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="p-2 border rounded focus:outline-none focus:ring-2 "
        required
      />
      <label className="text-lg font-medium text-gray-600">
        Confirm password
      </label>
      <Input
        name="ReEnterPassword"
        type="ReEnterPassword"
        placeholder="ReEnterPassword"
        value={rePassword}
        onChange={(e) => setRePassword(e.target.value)}
        className="p-2 border rounded focus:outline-none focus:ring-2 "
        required
      />
      <Button
        type="submit"
        className="rounded bg-button px-4 py-2 mt-4 text-sm text-white hover:bg-button/80"
      >
        Register
      </Button>
    </form>
  );
}
