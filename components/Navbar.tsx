"use client";

import Link from "next/link";
import { Menu } from "lucide-react";

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 w-full bg-slate-950/90 backdrop-blur-md z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

        <Link href="/" className="text-3xl font-bold">
          <span className="text-cyan-400">Future</span>
          <span className="text-white">Learn</span>
          <span className="text-cyan-400"> Academy</span>
        </Link>

        <nav className="hidden lg:flex gap-8 text-white font-medium">
          <Link href="/">Home</Link>
          <Link href="/courses">Courses</Link>
          <Link href="/internship">Internship</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
        </nav>

        <div className="hidden lg:flex gap-3">
          <button className="px-5 py-2 border border-cyan-400 rounded-lg text-cyan-400 hover:bg-cyan-500 hover:text-white transition">
            Login
          </button>

          <button className="px-5 py-2 bg-cyan-500 rounded-lg text-white hover:bg-cyan-600 transition">
            Register
          </button>
        </div>

        <button className="lg:hidden text-white">
          <Menu size={30}/>
        </button>

      </div>
    </header>
  );
}