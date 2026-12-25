"use client";

import Link from "next/link";
import {
  Home,
  BookOpen,
  GraduationCap,
  Briefcase,
  User,
  LogOut,
} from "lucide-react";

export default function Sidebar() {
  const menu = [
    { icon: <Home size={20} />, title: "Dashboard", href: "/dashboard" },
    { icon: <BookOpen size={20} />, title: "My Courses", href: "/courses" },
    { icon: <GraduationCap size={20} />, title: "Certificates", href: "/certificates" },
    { icon: <Briefcase size={20} />, title: "Internship", href: "/internship" },
    { icon: <User size={20} />, title: "Profile", href: "/profile" },
  ];

  return (
    <aside className="w-64 bg-slate-900 text-white min-h-screen p-6">
      <h2 className="text-2xl font-bold text-cyan-400 mb-8">
        Future Learn
      </h2>

      <nav className="space-y-3">
        {menu.map((item, index) => (
          <Link
            key={index}
            href={item.href}
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-800 transition"
          >
            {item.icon}
            {item.title}
          </Link>
        ))}

        <button className="flex items-center gap-3 p-3 w-full rounded-lg hover:bg-red-600 mt-10">
          <LogOut size={20} />
          Logout
        </button>
      </nav>
    </aside>
  );
}