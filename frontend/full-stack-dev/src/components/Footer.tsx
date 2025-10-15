import React from "react";

export default function Footer() {
  return (
    <div>
      <footer className="py-8 text-center border-t border-gray-300 mt-8">
        <div className="flex items-center justify-center mb-2">
          <span className="text-2xl mr-2">📦</span>
          <span className="font-bold text-lg">ShelfMate</span>
        </div>
        <p className="text-gray-600 text-sm">
          © 2025 ShelfMate. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
