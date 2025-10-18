import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@headlessui/react";

export default function Navbar() {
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
