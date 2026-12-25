"use client";

import { useEffect, useState } from "react";

import Link from "next/link";

import {
  getCategories,
  deleteCategory,
} from "@/lib/firestore/courseCategoryService";

import CourseCategoryTable from "@/components/admin/CourseCategoryTable";

export default function CourseCategoryPage() {

  const [categories, setCategories] = useState<any[]>([]);

  async function load() {
    const data = await getCategories();
    setCategories(data);
  }

  useEffect(() => {
    load();
  }, []);

  async function remove(id: string) {
    if (!confirm("Delete category?")) return;

    await deleteCategory(id);

    load();
  }

  return (
    <div className="p-8">

      <div className="flex justify-between mb-8">

        <h1 className="text-3xl font-bold">

          Course Categories

        </h1>

        <Link
          href="/admin/course-categories/add"
          className="bg-cyan-600 text-white px-6 py-3 rounded-lg"
        >
          Add Category
        </Link>

      </div>

      <CourseCategoryTable
        categories={categories}
        onDelete={remove}
      />

    </div>
  );
}