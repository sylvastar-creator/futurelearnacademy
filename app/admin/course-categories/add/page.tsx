"use client";

import { useRouter } from "next/navigation";

import CourseCategoryForm from "@/components/admin/CourseCategoryForm";

import { createCategory } from "@/lib/firestore/courseCategoryService";

export default function AddCategoryPage() {

  const router = useRouter();

  async function save(data: any) {

    await createCategory(data);

    router.push("/admin/course-categories");

  }

  return (

    <div className="p-8">

      <h1 className="text-3xl font-bold mb-8">

        Add Course Category

      </h1>

      <CourseCategoryForm
        onSubmit={save}
      />

    </div>

  );

}