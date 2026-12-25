"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const menu = [
  {
    title: "Dashboard",
    href: "/student/dashboard",
  },
  {
    title: "My Courses",
    href: "/student/my-courses",
  },
  {
    title: "Assignments",
    href: "/student/assignments",
  },
  {
    title: "Certificates",
    href: "/student/certificates",
  },
  {
    title: "Quiz Results",
    href: "/student/results",
  },
  {
    title: "Notes",
    href: "/student/notes",
  },
  {
    title: "Bookmarks",
    href: "/student/bookmarks",
  },
  {
    title: "Profile",
    href: "/student/profile",
  },
  {
    title: "Submissions",
    href: "/student/submissions",
  },
  {
    title: "Settings",
    href: "/student/settings",
  },
];

export default function StudentSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-72 min-h-screen bg-slate-900 text-white">
      <div className="p-6">
        <h1 className="text-3xl font-bold mb-10">
          Future Learn
        </h1>

        <nav className="space-y-2">
          {menu.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`block px-4 py-3 rounded-lg transition ${
                pathname === item.href
                  ? "bg-cyan-600"
                  : "hover:bg-slate-700"
              }`}
            >
              {item.title}
            </Link>
          ))}
        </nav>
      </div>
    </aside>
  );
}