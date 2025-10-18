"use client";
import React from "react";
import Image from "next/image";

export default function Footer() {
  return (
    <div>
      <footer className="py-8 text-center border-t border-gray-300 mt-8">
        <div className="flex items-center justify-center mb-2">
          <div className="flex items-end gap-2">
            <Image
              src="/logo1.png"
              alt="ShelfMate inventory management dashboard"
              width={100}
              height={10}
              className="rounded-lg w-full max-w-md object-cover"
            />
            <Image
              src="/logoText.png"
              alt="ShelfMate inventory management dashboard"
              width={100}
              height={10}
              className="rounded-lg w-full max-w-md object-cover"
            />
            <p className="text-gray-600 text-sm whitespace-nowrap ">
              © 2025. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
