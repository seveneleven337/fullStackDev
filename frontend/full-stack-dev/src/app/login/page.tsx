// app/login/page.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@headlessui/react";

export default function LoginPage() {
  const [user, setUser] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (!user || !password) {
        alert("Please fill in all fields");
        return;
      }
      if (password === "a" && user === "a") router.push("/home");
    } catch (error) {
      console.error(error);
      alert("Error login in");
    }
  };

  return (
    <form
      onSubmit={handleLogin}
      className="flex flex-col gap-3 max-w-sm mx-auto mt-10"
    >
      <h1 className="text-2xl font-bold mb-4 text-center">Login</h1>
      <Input
        name="text"
        type="text"
        placeholder="User"
        value={user}
        onChange={(e) => setUser(e.target.value)}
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
        Login
      </button>
    </form>
  );
}
