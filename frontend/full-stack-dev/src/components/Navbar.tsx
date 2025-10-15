import React from "react";
import Link from "next/link";
import { Button } from "@headlessui/react";

export default function Navbar() {
  return (
    <div>
      <nav className="fixed top-0 w-full bg-white/90 border-b border-gray-300 z-50 px-8 py-2 flex items-center justify-between backdrop-blur-sm">
        <div className="flex items-center">
          <span className="text-2xl mr-2">📦</span>
          <span className="text-2xl font-bold">ShelfMate</span>
        </div>
        <div className="flex gap-4">
          <Link href="/login">
            <Button className="rounded bg-white px-4 py-2 text-sm text-black  data-hover:bg-gray-200">
              Login
            </Button>
          </Link>
          <Link href="/login">
            <Button className="rounded bg-button px-4 py-2 text-sm text-white hover:bg-button/80">
              Register
            </Button>
          </Link>
        </div>
      </nav>
    </div>
  );
}
