import React from "react";

export default function Footer() {
  return (
    <footer className="bg-black text-gray-400 py-6 mt-10">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <p>© {new Date().getFullYear()} Your Restaurant. All rights reserved.</p>
        <p className="text-sm">
          Designed & built by <span className="text-yellow-400">Teju</span>.
        </p>
      </div>
    </footer>
  );
}
