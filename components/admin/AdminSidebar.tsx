"use client";

import Link from "next/link";
import {
  LayoutDashboard,
  BookOpen,
  Users,
  CreditCard,
  GraduationCap,
  Briefcase,
  Settings,
  ClipboardList,
  FileCheck,
  CircleHelp,
} from "lucide-react";

const menu = [
  {
    title: "Dashboard",
    href: "/admin",
    icon: LayoutDashboard,
  },
  {
    title: "Courses",
    href: "/admin/courses",
    icon: BookOpen,
  },
  {
    title: "Lessons",
    href: "/admin/lessons",
    icon: BookOpen,
  },
  {
  title: "Exams",
  href: "/admin/exams",
  icon: GraduationCap,
  },
  {
  title: "Question Bank",
  href: "/admin/question-bank",
  icon: BookOpen,
  },
  {
    title: "Students",
    href: "/admin/students",
    icon: Users,
  },
  {
    title: "Assignments",
    href: "/admin/assignments",
    icon: ClipboardList,
  },
  {
    title: "Assignment Reviews",
    href: "/admin/assignments/submissions",
    icon: FileCheck,
  },
  {
    title: "Quiz Management",
    href: "/admin/quizzes",
    icon: CircleHelp,
  },
  {
    title: "Payments",
    href: "/admin/payments",
    icon: CreditCard,
  },
  {
    title: "Certificates",
    href: "/admin/certificates",
    icon: GraduationCap,
  },
  {
    title: "Internships",
    href: "/admin/internships",
    icon: Briefcase,
  },
  
  {
    title: "Settings",
    href: "/admin/settings",
    icon: Settings,
  },
];

export default function AdminSidebar() {
  return (
    <aside className="w-72 bg-slate-900 text-white min-h-screen">
      <div className="p-6 border-b border-slate-800">
        <h1 className="text-2xl font-bold text-cyan-400">
          Future Learn
        </h1>

        <p className="text-sm text-slate-400 mt-1">
          Admin Panel
        </p>
      </div>

      <nav className="p-4 space-y-2">
        {menu.map((item) => {
          const Icon = item.icon;

          return (
            <Link
              key={`${item.title}-${item.href}`}
              href={item.href}
              className="flex items-center gap-3 rounded-lg p-3 hover:bg-slate-800 transition"
            >
              <Icon size={20} />
              <span>{item.title}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}